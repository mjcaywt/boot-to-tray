import { Notice, Platform, Plugin, PluginSettingTab, Setting } from "obsidian";
import type { App } from "obsidian";
import { FALLBACK_ICON } from "./icon";
import { t } from "./i18n";

interface BootToTraySettings {
	autostart: boolean;
	startHidden: boolean;
	closeToTray: boolean;
}

const DEFAULT_SETTINGS: BootToTraySettings = {
	autostart: false,
	startHidden: true,
	closeToTray: true,
};

/** Command-line switch our login item adds so a login launch knows it should stay hidden. */
const HIDDEN_SWITCH = "boot-to-tray-hidden";
/** Registry value name (HKCU\...\Run) of our login item. */
const LOGIN_ITEM_NAME = "Obsidian (Boot to Tray)";
/** A login launch is only honoured this long after Obsidian started (seconds). */
const HIDDEN_START_WINDOW_S = 180;
/** How long to keep re-hiding if Obsidian shows the window late during a hidden start (ms). */
const HIDDEN_GUARD_MS = 15000;

/* eslint-disable @typescript-eslint/no-explicit-any -- Electron objects reached through @electron/remote are untyped. */
type Remote = any;
type ElectronWindow = any;

function getRemote(): Remote | null {
	const req = (window as any).require;
	if (typeof req !== "function") return null;
	try {
		return req("@electron/remote");
	} catch {
		// fall through
	}
	try {
		return req("electron").remote ?? null;
	} catch {
		return null;
	}
}

export default class BootToTrayPlugin extends Plugin {
	settings: BootToTraySettings = { ...DEFAULT_SETTINGS };
	private remote: Remote | null = null;
	private win: ElectronWindow | null = null;
	private tray: any = null;
	private quitting = false;
	private reloadBypass = false;
	private lastCloseAt = 0;
	private decisionTimer: number | null = null;
	private hiddenGuardUntil = 0;
	private hookedUp = false;

	async onload(): Promise<void> {
		await this.loadSettings();
		this.addSettingTab(new BootToTraySettingTab(this.app, this));
		if (!Platform.isWin) return;
		this.remote = getRemote();
		if (!this.remote) {
			new Notice(t("noRemote"));
			return;
		}
		this.win = this.remote.getCurrentWindow();

		this.addCommand({ id: "hide-to-tray", name: t("cmdHide"), callback: () => this.hideWindow() });
		this.addCommand({ id: "show-window", name: t("cmdShow"), callback: () => this.showWindow() });

		this.hookUp();
		await this.createTray();

		if (this.consumeHiddenSwitch() && this.settings.startHidden) {
			this.hiddenGuardUntil = Date.now() + HIDDEN_GUARD_MS;
			this.hideWindow();
		}
		this.app.workspace.onLayoutReady(() => {
			if (Date.now() < this.hiddenGuardUntil) this.hideWindow();
			this.syncLoginItem();
		});
	}

	onunload(): void {
		const wasHidden = this.isHidden();
		this.teardown();
		// Never leave the user with a hidden window and no tray icon.
		if (wasHidden && !this.quitting) this.showWindow();
	}

	async loadSettings(): Promise<void> {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
		this.syncLoginItem();
	}

	isSupported(): boolean {
		return Platform.isWin && !!this.remote;
	}

	// ---------------------------------------------------------------- window

	private isHidden(): boolean {
		try {
			return !!this.win && !this.win.isDestroyed() && !this.win.isVisible();
		} catch {
			return false;
		}
	}

	/**
	 * Pop-out windows of this vault (the settings window, pop-out tabs) are separate
	 * BrowserWindows rendered by the same process as the main window.
	 */
	private popoutWindows(): ElectronWindow[] {
		try {
			const pid = this.win.webContents.getOSProcessId();
			const mainId = this.win.id;
			return (this.remote.BrowserWindow.getAllWindows() as ElectronWindow[]).filter(
				(w) => !w.isDestroyed() && w.id !== mainId && w.webContents.getOSProcessId() === pid,
			);
		} catch {
			return [];
		}
	}

	private hiddenPopoutIds = new Set<number>();

	hideWindow(): void {
		const w = this.win;
		if (!w) return;
		for (const p of this.popoutWindows()) {
			try {
				if (p.isVisible()) {
					this.hiddenPopoutIds.add(p.id);
					p.hide();
				}
			} catch {
				// window went away meanwhile
			}
		}
		try {
			if (!w.isDestroyed() && w.isVisible()) w.hide();
		} catch (e) {
			console.error("Boot to Tray: hide failed", e);
		}
	}

	showWindow(): void {
		this.hiddenGuardUntil = 0;
		const w = this.win;
		if (!w) return;
		try {
			if (w.isDestroyed()) return;
			if (w.isMinimized()) w.restore();
			w.show();
		} catch (e) {
			console.error("Boot to Tray: show failed", e);
		}
		for (const p of this.popoutWindows()) {
			try {
				if (this.hiddenPopoutIds.has(p.id)) p.showInactive();
			} catch {
				// window went away meanwhile
			}
		}
		this.hiddenPopoutIds.clear();
		try {
			w.focus();
		} catch {
			// ignore
		}
	}

	private toggleWindow(): void {
		let visible = false;
		try {
			visible = this.win.isVisible() && !this.win.isMinimized();
		} catch {
			// treat as hidden
		}
		if (visible) this.hideWindow();
		else this.showWindow();
	}

	quitApp(): void {
		this.quitting = true;
		this.teardown();
		try {
			this.remote.app.quit();
		} catch (e) {
			console.error("Boot to Tray: quit failed", e);
		}
	}

	// ---------------------------------------------------------------- close interception
	//
	// Clicking X (or Alt+F4) emits the main-process "close" event first, then the page's
	// beforeunload. Obsidian's own close handler destroys the window 3 s later unless the
	// event was default-prevented, so both are needed: beforeunload (synchronous) cancels the
	// close, the remote "close" listener prevents the forced destroy. A page reload
	// (Ctrl+R, "Reload app") also fires beforeunload but no "close": we cancel it, wait briefly
	// for a "close", and if none arrives we let the reload through.

	private onBeforeUnload = (e: BeforeUnloadEvent): void => {
		// Let it through; the "unload" handler cleans up once the page really goes away
		// (another beforeunload listener may still cancel it).
		if (this.quitting || this.reloadBypass || !this.settings.closeToTray || this.appIsQuitting()) return;
		e.preventDefault();
		e.returnValue = false as unknown as string;
		e.stopImmediatePropagation();
		this.decide();
	};

	private decide(): void {
		if (this.decisionTimer !== null) return;
		const started = Date.now();
		const check = () => {
			if (Date.now() - this.lastCloseAt < 2000) {
				this.decisionTimer = null;
				this.hideWindow();
				return;
			}
			if (Date.now() - started < 500) {
				this.decisionTimer = window.setTimeout(check, 50);
				return;
			}
			this.decisionTimer = null;
			this.reloadBypass = true;
			window.location.reload();
		};
		this.decisionTimer = window.setTimeout(check, 0);
	}

	private onWindowClose = (e: any): void => {
		if (this.quitting || !this.settings.closeToTray || this.appIsQuitting()) return;
		this.lastCloseAt = Date.now();
		try {
			e.preventDefault();
		} catch {
			// beforeunload still cancels the close
		}
		this.hideWindow();
	};

	private onSessionEnd = (): void => {
		// Windows shutdown / restart / log off: never block it.
		this.quitting = true;
		this.removeBeforeUnload();
	};

	private onBeforeQuit = (): void => {
		this.quitting = true;
	};

	private onUnloadPage = (): void => {
		this.teardown();
	};

	private onWindowShow = (): void => {
		if (Date.now() < this.hiddenGuardUntil) this.hideWindow();
	};

	/**
	 * Launching Obsidian again while it is hidden in the tray makes Obsidian open the vault
	 * picker; close that picker and bring this vault back instead.
	 */
	private onWindowCreated = (_e: any, created: ElectronWindow): void => {
		if (!this.isHidden()) return;
		let tries = 0;
		const check = () => {
			tries++;
			let url = "";
			try {
				if (created.isDestroyed()) return;
				url = created.webContents.getURL();
			} catch {
				return;
			}
			if (url.includes("starter.html")) {
				try {
					created.destroy();
				} catch {
					// ignore
				}
				this.showWindow();
				return;
			}
			if (!url && tries < 40) window.setTimeout(check, 50);
		};
		window.setTimeout(check, 0);
	};

	private appIsQuitting(): boolean {
		try {
			const ipc = (window as any).require("electron").ipcRenderer;
			return !!ipc.sendSync("is-quitting");
		} catch {
			return false;
		}
	}

	private hookUp(): void {
		if (this.hookedUp || !this.win) return;
		window.addEventListener("beforeunload", this.onBeforeUnload, { capture: true });
		window.addEventListener("unload", this.onUnloadPage);
		const app = this.remote.app;
		const listen = (target: any, ev: string, fn: (...a: any[]) => void) => {
			try {
				target.on(ev, fn);
			} catch (e) {
				console.error(`Boot to Tray: could not listen to ${ev}`, e);
			}
		};
		listen(this.win, "close", this.onWindowClose);
		listen(this.win, "show", this.onWindowShow);
		listen(this.win, "query-session-end", this.onSessionEnd);
		listen(this.win, "session-end", this.onSessionEnd);
		listen(app, "before-quit", this.onBeforeQuit);
		listen(app, "browser-window-created", this.onWindowCreated);
		this.hookedUp = true;
	}

	private removeBeforeUnload(): void {
		window.removeEventListener("beforeunload", this.onBeforeUnload, { capture: true });
	}

	/** Remove every main-process listener and the tray. Safe to call more than once. */
	private teardown(): void {
		if (this.decisionTimer !== null) {
			window.clearTimeout(this.decisionTimer);
			this.decisionTimer = null;
		}
		this.removeBeforeUnload();
		window.removeEventListener("unload", this.onUnloadPage);
		if (this.hookedUp && this.remote) {
			const off = (target: any, ev: string, fn: (...a: any[]) => void) => {
				try {
					target.removeListener(ev, fn);
				} catch {
					// window or app already gone
				}
			};
			const app = this.remote.app;
			off(this.win, "close", this.onWindowClose);
			off(this.win, "show", this.onWindowShow);
			off(this.win, "query-session-end", this.onSessionEnd);
			off(this.win, "session-end", this.onSessionEnd);
			off(app, "before-quit", this.onBeforeQuit);
			off(app, "browser-window-created", this.onWindowCreated);
		}
		this.hookedUp = false;
		this.destroyTray();
	}

	// ---------------------------------------------------------------- tray

	private async createTray(): Promise<void> {
		this.destroyTray();
		const { Tray, Menu, nativeImage, app } = this.remote;
		let image: any = null;
		try {
			image = await app.getFileIcon(this.remote.process.execPath, { size: "normal" });
		} catch {
			image = null;
		}
		try {
			if (!image || image.isEmpty()) image = nativeImage.createFromDataURL(FALLBACK_ICON);
			const tray = new Tray(image);
			tray.setToolTip(`Obsidian - ${this.app.vault.getName()}`);
			tray.setContextMenu(
				Menu.buildFromTemplate([
					{ label: t("trayShow"), click: () => this.showWindow() },
					{ label: t("trayHide"), click: () => this.hideWindow() },
					{ type: "separator" },
					{ label: t("trayQuit"), click: () => this.quitApp() },
				]),
			);
			tray.on("click", () => this.toggleWindow());
			this.tray = tray;
		} catch (e) {
			console.error("Boot to Tray: could not create the tray icon", e);
			new Notice(t("trayFailed"));
		}
	}

	private destroyTray(): void {
		if (!this.tray) return;
		try {
			this.tray.destroy();
		} catch {
			// already gone
		}
		this.tray = null;
	}

	// ---------------------------------------------------------------- start with Windows

	/** True once per Obsidian process when it was started by our login item. */
	private consumeHiddenSwitch(): boolean {
		if (!this.remote) return false;
		let has = false;
		const cl = this.remote.app.commandLine;
		try {
			has = !!cl.hasSwitch(HIDDEN_SWITCH);
		} catch {
			has = false;
		}
		if (!has) {
			try {
				has = (this.remote.process.argv as string[]).includes(`--${HIDDEN_SWITCH}`);
			} catch {
				has = false;
			}
		}
		if (!has) return false;
		try {
			cl.removeSwitch(HIDDEN_SWITCH);
		} catch {
			// fine: the uptime check below still limits it to start-up
		}
		let uptime = 0;
		try {
			uptime = this.remote.process.uptime();
		} catch {
			uptime = 0;
		}
		return uptime < HIDDEN_START_WINDOW_S;
	}

	private loginItemOptions(): { path: string; args: string[]; name: string } {
		return {
			path: this.remote.process.execPath,
			args: this.settings.startHidden ? [`--${HIDDEN_SWITCH}`] : [],
			name: LOGIN_ITEM_NAME,
		};
	}

	syncLoginItem(): void {
		if (!this.isSupported()) return;
		const opts = this.loginItemOptions();
		try {
			if (this.settings.autostart) {
				this.remote.app.setLoginItemSettings({ ...opts, openAtLogin: true, enabled: true });
			} else if (this.loginItemState().registered) {
				this.remote.app.setLoginItemSettings({ ...opts, openAtLogin: false });
			}
		} catch (e) {
			console.error("Boot to Tray: could not update the startup entry", e);
			new Notice(t("autostartFailed"));
		}
	}

	/** What Windows will actually do at the next sign-in. */
	loginItemState(): { registered: boolean; willLaunch: boolean } {
		if (!this.isSupported()) return { registered: false, willLaunch: false };
		try {
			const s = this.remote.app.getLoginItemSettings(this.loginItemOptions());
			const items: any[] = s.launchItems ?? [];
			const ours = items.find((i) => i.name === LOGIN_ITEM_NAME);
			const registered = !!ours || !!s.openAtLogin;
			const willLaunch = ours ? ours.enabled !== false : !!s.executableWillLaunchAtLogin;
			return { registered, willLaunch: registered && willLaunch };
		} catch {
			return { registered: false, willLaunch: false };
		}
	}

	/** Self-hosted LiveSync pauses while the window is hidden unless this option is on. */
	liveSyncKeepsRunning(): boolean | null {
		try {
			const p = (this.app as any).plugins?.plugins?.["obsidian-livesync"];
			const v = p?.core?.settings?.keepReplicationActiveInBackground ?? p?.settings?.keepReplicationActiveInBackground;
			return typeof v === "boolean" ? v : null;
		} catch {
			return null;
		}
	}
}

class BootToTraySettingTab extends PluginSettingTab {
	constructor(
		app: App,
		private plugin: BootToTrayPlugin,
	) {
		super(app, plugin);
	}

	display(): void {
		const { containerEl } = this;
		const p = this.plugin;
		containerEl.empty();

		if (!p.isSupported()) {
			containerEl.createEl("p", { text: t("windowsOnly") });
			return;
		}

		new Setting(containerEl)
			.setName(t("autostartName"))
			.setDesc(this.autostartDesc())
			.addToggle((tg) =>
				tg.setValue(p.settings.autostart).onChange(async (v) => {
					p.settings.autostart = v;
					await p.saveSettings();
					this.display();
				}),
			);

		new Setting(containerEl)
			.setName(t("startHiddenName"))
			.setDesc(t("startHiddenDesc"))
			.addToggle((tg) =>
				tg.setValue(p.settings.startHidden).onChange(async (v) => {
					p.settings.startHidden = v;
					await p.saveSettings();
				}),
			);

		new Setting(containerEl)
			.setName(t("closeToTrayName"))
			.setDesc(t("closeToTrayDesc"))
			.addToggle((tg) =>
				tg.setValue(p.settings.closeToTray).onChange(async (v) => {
					p.settings.closeToTray = v;
					await p.saveSettings();
				}),
			);

		if (p.liveSyncKeepsRunning() === false) {
			const warn = containerEl.createDiv({ cls: "boot-to-tray-warning" });
			warn.createEl("p", { text: t("liveSyncWarning") });
		}
	}

	private autostartDesc(): string {
		const s = this.plugin.loginItemState();
		if (!this.plugin.settings.autostart) return t("autostartDesc");
		if (s.willLaunch) return `${t("autostartDesc")} ${t("autostartOn")}`;
		if (s.registered) return `${t("autostartDesc")} ${t("autostartBlocked")}`;
		return `${t("autostartDesc")} ${t("autostartMissing")}`;
	}
}
