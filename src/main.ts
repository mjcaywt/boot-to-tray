import { FileSystemAdapter, Notice, Platform, Plugin, PluginSettingTab } from "obsidian";
import type { App, Setting, SettingDefinitionItem } from "obsidian";
import { FALLBACK_ICON } from "./icon";
import { getIpcRenderer, getRemote } from "./electron";
import type { ElectronWindow, LaunchItem, Listener, NativeImage, PreventableEvent, Remote, Tray } from "./electron";
import { t } from "./i18n";
import {
	DEFAULT_HOTKEY,
	acceleratorFromEvent,
	canonicalAccelerator,
	canonicalObsidianHotkey,
	displayHotkey,
	isReservedShortcut,
} from "./hotkey";

interface BootToTraySettings {
	autostart: boolean;
	startHidden: boolean;
	closeToTray: boolean;
	/** Electron accelerator of the global show/hide hotkey; "" = off. */
	hotkey: string;
	/** Arguments last written to the startup entry (Electron can't read them back). */
	loginArgs?: string;
	/** Restart Self-hosted LiveSync's live sync when it failed to connect and stays disconnected. */
	reconnectLiveSync: boolean;
}

export type HotkeyState =
	| { kind: "off" }
	| { kind: "ok"; acc: string }
	| { kind: "taken"; acc: string }
	| { kind: "obsidian"; acc: string; command: string }
	| { kind: "reserved"; acc: string }
	| { kind: "invalid"; acc: string };

const DEFAULT_SETTINGS: BootToTraySettings = {
	autostart: false,
	startHidden: true,
	closeToTray: true,
	hotkey: DEFAULT_HOTKEY,
	reconnectLiveSync: true,
};

/** Command-line switch our login item adds so a login launch knows it should stay hidden. */
const HIDDEN_SWITCH = "boot-to-tray-hidden";
/** Local-storage key: this vault created the startup entry on this PC. */
const OWNS_LOGIN_ITEM_KEY = "boot-to-tray-owns-startup-entry";
/** Registry value name (HKCU\...\Run) of our login item. */
const LOGIN_ITEM_NAME = "Obsidian (Boot to Tray)";
/** A login launch is only honoured this long after Obsidian started (seconds). */
const HIDDEN_START_WINDOW_S = 180;
/** How long to keep re-hiding if Obsidian shows the window late during a hidden start (ms). */
const HIDDEN_GUARD_MS = 15000;
/*
 * Holding the hotkey down makes Windows send it again and again (keyboard auto-repeat: the
 * first repeat after 250-1000 ms, then one every ~33 ms by default). Like other apps' show/hide
 * hotkeys, every event may toggle, but at most once per HOTKEY_THROTTLE_MS: holding the keys
 * keeps switching the window between front and tray at that pace.
 */
const HOTKEY_THROTTLE_MS = 150;
/** Toggles closer together than this alternate by visibility, not by focus (focus can lag) (ms). */
const HOTKEY_BURST_MS = 1000;
/** After (re)registering, ignore the keys that may still be held from recording them (ms). */
const HOTKEY_SETTLE_MS = 1100;
/*
 * Self-hosted LiveSync gives up when its live sync can't reach the server at start-up (for
 * example Obsidian started at sign-in before the network or a VPN was ready) and only tries
 * again after the browser reports the network coming back, which never happens while the PC
 * stayed online. We look every LIVESYNC_CHECK_MS; disconnected in two looks in a row = stuck,
 * then we restart its live sync, pausing longer after every failed try.
 */
const LIVESYNC_CHECK_MS = 30000;
const LIVESYNC_RETRY_MIN_MS = 60000;
const LIVESYNC_RETRY_MAX_MS = 15 * 60000;
/** Replicator states of a live sync that is not running. */
const LIVESYNC_STUCK = new Set(["NOT_CONNECTED", "ERRORED", "CLOSED"]);

/** Undocumented parts of Obsidian's App this plugin reads (all optional: they may change). */
interface ObsidianHotkey {
	modifiers?: string[];
	key?: string;
}
interface AppInternals {
	appId?: string;
	hotkeyManager?: {
		getHotkeys?(id: string): ObsidianHotkey[] | undefined;
		getDefaultHotkeys?(id: string): ObsidianHotkey[] | undefined;
	};
	commands?: { commands?: Record<string, { name?: string } | undefined> };
	plugins?: { plugins?: Record<string, LiveSyncLike | undefined> };
}
/** The parts of Self-hosted LiveSync (1.0.x) this plugin reads or calls (all optional: they may change). */
interface LiveSyncSettings {
	keepReplicationActiveInBackground?: unknown;
	isConfigured?: unknown;
	liveSync?: unknown;
	remoteType?: unknown;
}
interface LiveSyncServices {
	setting?: { currentSettings?(): LiveSyncSettings | undefined };
	appLifecycle?: { isReady?(): boolean; isSuspended?(): boolean };
	replicator?: { getActiveReplicator?(): { syncStatus?: unknown } | null | undefined };
	replication?: {
		startContinuous?(options: { trigger: string; interaction: { kind: string } }): Promise<unknown>;
	};
}
interface LiveSyncLike {
	core?: { settings?: LiveSyncSettings; services?: LiveSyncServices };
	settings?: LiveSyncSettings;
}

type ToggleKey = "autostart" | "startHidden" | "closeToTray" | "reconnectLiveSync";

export default class BootToTrayPlugin extends Plugin {
	settings: BootToTraySettings = { ...DEFAULT_SETTINGS };
	private remote: Remote | null = null;
	private win: ElectronWindow | null = null;
	private tray: Tray | null = null;
	private quitting = false;
	private reloadBypass = false;
	private lastCloseAt = 0;
	private decisionTimer: number | null = null;
	private hiddenGuardUntil = 0;
	private hookedUp = false;
	private sessionEndingUntil = 0;
	private registeredHotkey: string | null = null;
	private hotkeySuspended = false;
	private lastToggleAt = 0;
	private lastHotkeyAt = 0;
	private hotkeyQuietUntil = 0;
	hotkeyState: HotkeyState = { kind: "off" };
	private liveSyncStuckSince = 0;
	private liveSyncNextTryAt = 0;
	private liveSyncRetryMs = LIVESYNC_RETRY_MIN_MS;
	private liveSyncRestarting = false;
	/** How often this session restarted LiveSync's live sync, and when last (for diagnosis). */
	liveSyncRestarts = 0;
	liveSyncLastRestartAt = 0;

	async onload(): Promise<void> {
		if (Platform.isWin) {
			this.remote = getRemote();
			if (this.remote) {
				this.win = this.remote.getCurrentWindow();
				// Obsidian has already shown the window by now: hide it before anything that
				// awaits. The startup entry only carries the switch while "Start in the tray" is on.
				if (this.consumeHiddenSwitch()) {
					this.hiddenGuardUntil = Date.now() + HIDDEN_GUARD_MS;
					this.hideWindow();
				}
			}
		}
		await this.loadSettings();
		this.addSettingTab(new BootToTraySettingTab(this.app, this));
		if (!Platform.isWin) return;
		if (!this.remote) {
			new Notice(t("noRemote"));
			return;
		}

		this.hookUp();
		this.registerInterval(window.setInterval(this.checkLiveSync, LIVESYNC_CHECK_MS));
		await this.createTray();
		if (!this.tray && this.isHidden()) {
			// No tray icon means no way back: don't stay hidden.
			this.hiddenGuardUntil = 0;
			this.showWindow();
		}

		this.app.workspace.onLayoutReady(() => {
			if (Date.now() < this.hiddenGuardUntil) this.hideWindow();
			this.syncLoginItem();
			// After layout-ready so other plugins' hotkeys are known for the clash check.
			this.applyHotkey(true);
		});
	}

	onunload(): void {
		const wasHidden = this.isHidden();
		this.teardown();
		// Never leave the user with a hidden window and no tray icon.
		if (wasHidden && !this.quitting) this.showWindow();
	}

	/** data.json may be hand-edited or from an older version: take only well-typed values. */
	async loadSettings(): Promise<void> {
		const raw: unknown = await this.loadData();
		const data: Partial<Record<keyof BootToTraySettings, unknown>> = raw && typeof raw === "object" ? raw : {};
		const s: BootToTraySettings = { ...DEFAULT_SETTINGS };
		for (const k of ["autostart", "startHidden", "closeToTray", "reconnectLiveSync"] as const) {
			const v = data[k];
			if (typeof v === "boolean") s[k] = v;
		}
		if (typeof data.hotkey === "string") s.hotkey = data.hotkey;
		if (typeof data.loginArgs === "string") s.loginArgs = data.loginArgs;
		this.settings = s;
	}

	/** @param autostartChanged the user just switched "Start with Windows" on (true) or off (false) in this vault */
	async saveSettings(autostartChanged?: boolean): Promise<void> {
		await this.saveData(this.settings);
		this.syncLoginItem(autostartChanged);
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
		if (!this.win || !this.remote) return [];
		try {
			const pid = this.win.webContents.getOSProcessId();
			const mainId = this.win.id;
			return this.remote.BrowserWindow.getAllWindows().filter(
				(w) => !w.isDestroyed() && w.id !== mainId && w.webContents.getOSProcessId() === pid,
			);
		} catch {
			return [];
		}
	}

	private hiddenPopoutIds = new Set<number>();
	/** The pop-out window (e.g. the settings window) that was in front when we hid everything. */
	private focusedPopoutId: number | null = null;
	/** Id of the Obsidian window that got the focus last (a tray click takes the focus away first). */
	private lastFocusedId: number | null = null;

	/**
	 * Electron hides a window without activating another one, so a hidden window would keep
	 * the keyboard and typing would go nowhere until the user clicks something. blur() hands
	 * the focus to the next visible window first.
	 */
	hideWindow(): void {
		const w = this.win;
		if (!w) return;
		for (const p of this.popoutWindows()) {
			try {
				if (p.isVisible()) {
					const focused = p.isFocused();
					if (focused || p.id === this.lastFocusedId) this.focusedPopoutId = p.id;
					if (focused) p.blur();
					this.hiddenPopoutIds.add(p.id);
					p.hide();
				}
			} catch {
				// window went away meanwhile
			}
		}
		try {
			// isVisible() is false for a minimized window too; it still has its taskbar button
			// (closing it from there must send it to the tray as well).
			if (!w.isDestroyed() && (w.isVisible() || w.isMinimized())) {
				if (w.isFocused()) w.blur();
				w.hide();
			}
		} catch (e) {
			console.error("Boot to Tray: hide failed", e);
		}
	}

	/** @param focusMain put the main window in front even if a pop-out window had the focus before hiding */
	showWindow(focusMain = false): void {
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
		// Showing the main window puts it on top; give the front back to the pop-out that had it.
		let front = w;
		for (const p of this.popoutWindows()) {
			try {
				if (this.hiddenPopoutIds.has(p.id)) {
					p.showInactive();
					if (!focusMain && p.id === this.focusedPopoutId) front = p;
				}
			} catch {
				// window went away meanwhile
			}
		}
		this.hiddenPopoutIds.clear();
		this.focusedPopoutId = null;
		try {
			front.focus();
		} catch {
			// ignore
		}
	}

	private toggleWindow(): void {
		let visible = false;
		try {
			visible = !!this.win && this.win.isVisible() && !this.win.isMinimized();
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
			this.remote?.app.quit();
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
		if (this.quitting || this.reloadBypass || !this.settings.closeToTray || this.sessionEnding() || this.appIsQuitting()) return;
		e.preventDefault();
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
			// After an earlier X-to-tray Obsidian still thinks this window is closing, and its own
			// beforeunload would turn this reload into a quit.
			this.clearObsidianClosingFlag();
			window.location.reload();
		};
		this.decisionTimer = window.setTimeout(check, 0);
	}

	private onWindowClose = (e: PreventableEvent): void => {
		if (this.quitting || !this.settings.closeToTray || this.sessionEnding() || this.appIsQuitting()) return;
		this.lastCloseAt = Date.now();
		try {
			e.preventDefault();
		} catch {
			// beforeunload still cancels the close
		}
		this.hideWindow();
		this.clearObsidianClosingFlag();
	};

	/**
	 * Obsidian's main process marks a window as closing on its "close" event and never clears
	 * the mark (it expects the window to go away). Its renderer then treats the next reload as
	 * a quit. Reset the mark once we have turned the close into a hide.
	 */
	private clearObsidianClosingFlag(): void {
		try {
			if (this.remote && this.win) this.remote.getGlobal("Object").assign(this.win, { closing: false });
		} catch (e) {
			console.error("Boot to Tray: could not reset Obsidian's closing flag", e);
		}
	}

	/** Windows asked whether it may shut down / restart / sign out: let every close through for a while. */
	private onQuerySessionEnd = (): void => {
		this.sessionEndingUntil = Date.now() + 60000;
	};

	/** The session really ends now. */
	private onSessionEnd = (): void => {
		this.quitting = true;
	};

	private sessionEnding(): boolean {
		return Date.now() < this.sessionEndingUntil;
	}

	private onBeforeQuit = (): void => {
		this.quitting = true;
	};

	private onUnloadPage = (): void => {
		this.teardown();
	};

	private onWindowShow = (): void => {
		if (Date.now() < this.hiddenGuardUntil) this.hideWindow();
	};

	private onAnyWindowFocus = (_e: unknown, focused: ElectronWindow): void => {
		try {
			this.lastFocusedId = focused.id;
		} catch {
			// window went away meanwhile
		}
	};

	/**
	 * Launching Obsidian again while it is hidden in the tray makes Obsidian open the vault
	 * picker; close that picker and bring this vault back instead.
	 */
	private onWindowCreated = (_e: unknown, created: ElectronWindow): void => {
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

	/**
	 * An obsidian:// link or a double-clicked .md file while hidden: Obsidian only restores and
	 * focuses the window, which leaves a hidden window hidden. Show it if the target is this vault.
	 */
	private onSecondInstance = (_e: unknown, argv: string[] | undefined): void => {
		if (!this.isHidden() || !this.targetsThisVault(argv ?? [])) return;
		this.showWindow(true);
	};

	private targetsThisVault(argv: string[]): boolean {
		const name = this.app.vault.getName();
		const id = this.internals().appId;
		const adapter = this.app.vault.adapter;
		const base = adapter instanceof FileSystemAdapter ? adapter.getBasePath().toLowerCase() : "";
		for (const a of argv) {
			if (/^obsidian:\/\//i.test(a)) {
				try {
					const u = new URL(a);
					const vault = u.searchParams.get("vault");
					if (vault) return vault === name || vault === id;
					const path = u.searchParams.get("path");
					if (path) return !!base && path.toLowerCase().startsWith(base);
				} catch {
					// not a URL we understand
				}
				return true;
			}
			if (/\.(md|canvas|base)$/i.test(a)) return !!base && a.toLowerCase().startsWith(base);
		}
		// Plain relaunch: the vault picker handler deals with it.
		return false;
	}

	private appIsQuitting(): boolean {
		try {
			return !!getIpcRenderer()?.sendSync("is-quitting");
		} catch {
			return false;
		}
	}

	private internals(): AppInternals {
		return this.app as unknown as AppInternals;
	}

	private hookUp(): void {
		if (this.hookedUp || !this.win || !this.remote) return;
		window.addEventListener("beforeunload", this.onBeforeUnload, { capture: true });
		window.addEventListener("unload", this.onUnloadPage);
		const app = this.remote.app;
		const listen = (target: ElectronWindow | Remote["app"], ev: string, fn: Listener) => {
			try {
				target.on(ev, fn);
			} catch (e) {
				console.error(`Boot to Tray: could not listen to ${ev}`, e);
			}
		};
		listen(this.win, "close", this.onWindowClose);
		listen(this.win, "show", this.onWindowShow);
		listen(this.win, "query-session-end", this.onQuerySessionEnd);
		listen(this.win, "session-end", this.onSessionEnd);
		listen(app, "before-quit", this.onBeforeQuit);
		listen(app, "browser-window-created", this.onWindowCreated);
		listen(app, "browser-window-focus", this.onAnyWindowFocus);
		listen(app, "second-instance", this.onSecondInstance);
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
		if (this.hookedUp && this.remote && this.win) {
			const off = (target: ElectronWindow | Remote["app"], ev: string, fn: Listener) => {
				try {
					target.removeListener(ev, fn);
				} catch {
					// window or app already gone
				}
			};
			const app = this.remote.app;
			off(this.win, "close", this.onWindowClose);
			off(this.win, "show", this.onWindowShow);
			off(this.win, "query-session-end", this.onQuerySessionEnd);
			off(this.win, "session-end", this.onSessionEnd);
			off(app, "before-quit", this.onBeforeQuit);
			off(app, "browser-window-created", this.onWindowCreated);
			off(app, "browser-window-focus", this.onAnyWindowFocus);
			off(app, "second-instance", this.onSecondInstance);
		}
		this.hookedUp = false;
		this.unregisterHotkey();
		this.destroyTray();
	}

	// ---------------------------------------------------------------- global hotkey

	private onHotkey = (): void => {
		const now = Date.now();
		const gap = now - this.lastHotkeyAt;
		this.lastHotkeyAt = now;
		if (now < this.hotkeyQuietUntil) {
			// Still the keys held while recording the combination: wait until they are released.
			if (gap < 200) this.hotkeyQuietUntil = Math.max(this.hotkeyQuietUntil, now + 200);
			return;
		}
		if (now - this.lastToggleAt < HOTKEY_THROTTLE_MS) return;
		const burst = now - this.lastToggleAt < HOTKEY_BURST_MS;
		this.lastToggleAt = now;
		let hide = false;
		try {
			const w = this.win;
			if (!w) return;
			if (burst) {
				// Held keys / quick presses: strictly alternate. Visibility changes at once; focus
				// may not have arrived yet after the previous show.
				hide = w.isVisible() && !w.isMinimized();
			} else {
				// "In front" = the main window or one of its pop-outs (settings window) has the focus.
				hide = [w, ...this.popoutWindows()].some((x) => x.isVisible() && !x.isMinimized() && x.isFocused());
			}
		} catch {
			hide = false;
		}
		if (hide) this.hideWindow();
		else this.showWindow();
	};

	private unregisterHotkey(): void {
		if (!this.registeredHotkey || !this.remote) {
			this.registeredHotkey = null;
			return;
		}
		try {
			this.remote.globalShortcut.unregister(this.registeredHotkey);
		} catch {
			// app already quitting
		}
		this.registeredHotkey = null;
	}

	/** Name of the Obsidian command that already uses this key combination, if any. */
	private obsidianClash(acc: string): string | null {
		const want = canonicalAccelerator(acc);
		try {
			const { hotkeyManager: hm, commands } = this.internals();
			const cmds = commands?.commands ?? {};
			for (const id of Object.keys(cmds)) {
				let hks = hm?.getHotkeys?.(id);
				if (hks === undefined) hks = hm?.getDefaultHotkeys?.(id);
				for (const hk of hks ?? []) {
					if (canonicalObsidianHotkey(hk) === want) return cmds[id]?.name ?? id;
				}
			}
		} catch (e) {
			console.error("Boot to Tray: could not read Obsidian's hotkeys", e);
		}
		return null;
	}

	/** Register settings.hotkey system-wide; report a clash when notify is set. */
	applyHotkey(notify: boolean): HotkeyState {
		this.unregisterHotkey();
		this.hotkeySuspended = false;
		const acc = this.settings.hotkey;
		let state: HotkeyState;
		if (!this.remote || !this.isSupported() || !acc) {
			state = { kind: "off" };
		} else {
			const command = this.obsidianClash(acc);
			if (isReservedShortcut(acc)) {
				state = { kind: "reserved", acc };
			} else if (command) {
				state = { kind: "obsidian", acc, command };
			} else {
				const gs = this.remote.globalShortcut;
				let ok = false;
				let invalid = false;
				try {
					// Held by this Obsidian already (another vault, or a page that crashed
					// before cleaning up): take it over, the newest vault wins.
					if (gs.isRegistered(acc)) gs.unregister(acc);
					ok = !!gs.register(acc, this.onHotkey);
				} catch (e) {
					console.error("Boot to Tray: could not register the hotkey", e);
					invalid = true;
				}
				if (ok) {
					this.registeredHotkey = acc;
					// The keys may still be down (just recorded in the settings box): their
					// auto-repeat must not toggle the window.
					this.hotkeyQuietUntil = Date.now() + HOTKEY_SETTLE_MS;
				}
				state = ok ? { kind: "ok", acc } : invalid ? { kind: "invalid", acc } : { kind: "taken", acc };
			}
		}
		this.hotkeyState = state;
		if (notify && state.kind !== "ok" && state.kind !== "off") this.tellUser(hotkeyProblem(state));
		return state;
	}

	/** Free the hotkey while the user records a new one, so pressing it doesn't toggle the window. */
	suspendHotkey(): void {
		this.hotkeySuspended = true;
		this.unregisterHotkey();
	}

	resumeHotkey(): void {
		if (this.hotkeySuspended) this.applyHotkey(false);
	}

	/** A Notice when the window is on screen, a Windows notification from the tray icon otherwise. */
	private tellUser(msg: string): void {
		let visible = false;
		try {
			visible = !!this.win && this.win.isVisible();
		} catch {
			visible = false;
		}
		if (!visible && this.tray) {
			try {
				this.tray.displayBalloon({ iconType: "warning", title: "Obsidian", content: msg });
				return;
			} catch {
				// fall back to a Notice
			}
		}
		new Notice(msg, 15000);
	}

	// ---------------------------------------------------------------- tray

	private async createTray(): Promise<void> {
		this.destroyTray();
		if (!this.remote) return;
		const { Tray, Menu, nativeImage, app } = this.remote;
		let image: NativeImage | null = null;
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
				has = this.remote.process.argv.includes(`--${HIDDEN_SWITCH}`);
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
			path: this.remote?.process.execPath ?? "",
			args: this.settings.startHidden ? [`--${HIDDEN_SWITCH}`] : [],
			name: LOGIN_ITEM_NAME,
		};
	}

	private ourLoginItem(): LaunchItem | null {
		if (!this.remote) return null;
		try {
			const s = this.remote.app.getLoginItemSettings(this.loginItemOptions());
			return (s.launchItems ?? []).find((i) => i.name === LOGIN_ITEM_NAME) ?? null;
		} catch {
			return null;
		}
	}

	/**
	 * Whether this vault, on this PC, wrote the startup entry. Kept in Obsidian's local storage
	 * (per vault and per device), not in data.json, so that it neither syncs to other PCs nor
	 * is shared with other vaults: all vaults share the one startup entry, and a vault that
	 * never turned "Start with Windows" on must not delete the entry another vault created.
	 */
	private ownsLoginItem(): boolean {
		return this.app.loadLocalStorage(OWNS_LOGIN_ITEM_KEY) === true;
	}

	private setOwnsLoginItem(owns: boolean): void {
		this.app.saveLocalStorage(OWNS_LOGIN_ITEM_KEY, owns ? true : null);
	}

	/**
	 * Bring the startup entry in line with the settings. Only rewrites it when something
	 * changed, and keeps it disabled if the user disabled it in Task Manager — unless the
	 * user has just switched "Start with Windows" on. With the setting off, removes the entry
	 * only when the user just switched it off here, or when this vault created it on this PC.
	 */
	syncLoginItem(autostartChanged?: boolean): void {
		if (!this.remote || !this.isSupported()) return;
		const opts = this.loginItemOptions();
		const argsKey = opts.args.join(" ");
		const turnedOn = autostartChanged === true;
		try {
			const ours = this.ourLoginItem();
			if (this.settings.autostart) {
				const samePath = !!ours && String(ours.path ?? "").toLowerCase() === opts.path.toLowerCase();
				if (turnedOn || !ours || !samePath || this.settings.loginArgs !== argsKey) {
					const enabled = turnedOn || !ours ? true : ours.enabled !== false;
					this.remote.app.setLoginItemSettings({ ...opts, openAtLogin: true, enabled });
					if (this.settings.loginArgs !== argsKey) {
						this.settings.loginArgs = argsKey;
						void this.saveData(this.settings);
					}
				}
				this.setOwnsLoginItem(true);
			} else {
				if (ours && (autostartChanged === false || this.ownsLoginItem())) {
					this.remote.app.setLoginItemSettings({ ...opts, openAtLogin: false });
				}
				this.setOwnsLoginItem(false);
			}
		} catch (e) {
			console.error("Boot to Tray: could not update the startup entry", e);
			new Notice(t("autostartFailed"));
		}
	}

	/** What Windows will actually do at the next sign-in. */
	loginItemState(): { registered: boolean; willLaunch: boolean } {
		if (!this.remote || !this.isSupported()) return { registered: false, willLaunch: false };
		try {
			const s = this.remote.app.getLoginItemSettings(this.loginItemOptions());
			const items = s.launchItems ?? [];
			const ours = items.find((i) => i.name === LOGIN_ITEM_NAME);
			const registered = !!ours || !!s.openAtLogin;
			const willLaunch = ours ? ours.enabled !== false : !!s.executableWillLaunchAtLogin;
			return { registered, willLaunch: registered && willLaunch };
		} catch {
			return { registered: false, willLaunch: false };
		}
	}

	liveSyncInstalled(): boolean {
		return !!this.internals().plugins?.plugins?.["obsidian-livesync"];
	}

	/**
	 * LiveSync's services when its live sync should be running right now: configured for its
	 * default server type (remoteType "") in LiveSync mode, started up, not paused by the user, and not paused on
	 * purpose because the window is hidden. Otherwise null.
	 */
	private liveSyncServicesToKeepUp(): LiveSyncServices | null {
		const sv = this.internals().plugins?.plugins?.["obsidian-livesync"]?.core?.services;
		if (typeof sv?.replication?.startContinuous !== "function") return null;
		const s = sv.setting?.currentSettings?.();
		if (!s || s.isConfigured !== true || s.liveSync !== true || s.remoteType !== "") return null;
		if (sv.appLifecycle?.isReady?.() !== true || sv.appLifecycle.isSuspended?.() !== false) return null;
		if (activeDocument.hidden && s.keepReplicationActiveInBackground !== true) return null;
		return sv;
	}

	private checkLiveSync = (): void => {
		if (this.liveSyncRestarting) return;
		let sv: LiveSyncServices | null = null;
		let status: unknown;
		try {
			sv = this.settings.reconnectLiveSync ? this.liveSyncServicesToKeepUp() : null;
			status = sv?.replicator?.getActiveReplicator?.()?.syncStatus;
		} catch {
			sv = null;
		}
		const replication = sv?.replication;
		if (!replication || typeof status !== "string" || !LIVESYNC_STUCK.has(status)) {
			this.liveSyncStuckSince = 0;
			this.liveSyncNextTryAt = 0;
			this.liveSyncRetryMs = LIVESYNC_RETRY_MIN_MS;
			return;
		}
		const now = Date.now();
		if (this.liveSyncStuckSince === 0) {
			// Could be a normal start-up or a reconnect in progress: wait for the next look.
			this.liveSyncStuckSince = now;
			return;
		}
		if (now < this.liveSyncNextTryAt) return;
		this.liveSyncRestarting = true;
		this.liveSyncRestarts++;
		this.liveSyncLastRestartAt = now;
		// The same call LiveSync makes itself when it resumes. It only touches replication:
		// no window is shown, focused or restarted.
		let attempt: Promise<unknown>;
		try {
			attempt = Promise.resolve(replication.startContinuous?.({ trigger: "resume", interaction: { kind: "forbidden" } }));
		} catch (e) {
			attempt = Promise.reject(e instanceof Error ? e : new Error(String(e)));
		}
		void attempt
			.catch((e: unknown) => console.warn("Boot to Tray: restarting Self-hosted LiveSync failed", e))
			.finally(() => {
				this.liveSyncRestarting = false;
				this.liveSyncNextTryAt = Date.now() + this.liveSyncRetryMs;
				this.liveSyncRetryMs = Math.min(this.liveSyncRetryMs * 2, LIVESYNC_RETRY_MAX_MS);
			});
	};

	/** Self-hosted LiveSync pauses while the window is hidden unless this option is on. */
	liveSyncKeepsRunning(): boolean | null {
		try {
			const p = this.internals().plugins?.plugins?.["obsidian-livesync"];
			const v = p?.core?.settings?.keepReplicationActiveInBackground ?? p?.settings?.keepReplicationActiveInBackground;
			return typeof v === "boolean" ? v : null;
		} catch {
			return null;
		}
	}
}

function hotkeyProblem(s: HotkeyState): string {
	switch (s.kind) {
		case "taken":
			return t("hotkeyTaken").replace("{acc}", displayHotkey(s.acc));
		case "obsidian":
			return t("hotkeyObsidian").replace("{acc}", displayHotkey(s.acc)).replace("{command}", s.command);
		case "reserved":
			return t("hotkeyReserved").replace("{acc}", displayHotkey(s.acc));
		case "invalid":
			return t("hotkeyInvalid").replace("{acc}", s.acc);
		default:
			return "";
	}
}

class BootToTraySettingTab extends PluginSettingTab {
	constructor(
		app: App,
		private plugin: BootToTrayPlugin,
	) {
		super(app, plugin);
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const p = this.plugin;
		if (!p.isSupported()) return [{ name: t("windowsOnly") }];
		return [
			{
				// A render row rather than a control: Obsidian does not re-render a focused control
				// row, and the status line in its description has to follow the toggle.
				name: t("autostartName"),
				desc: this.autostartDesc(),
				render: (setting) => {
					setting.addToggle((tg) =>
						tg.setValue(p.settings.autostart).onChange((v) => void this.setControlValue("autostart", v)),
					);
				},
			},
			{ name: t("startHiddenName"), desc: t("startHiddenDesc"), control: { type: "toggle", key: "startHidden" } },
			{ name: t("closeToTrayName"), desc: t("closeToTrayDesc"), control: { type: "toggle", key: "closeToTray" } },
			{ name: t("hotkeyName"), desc: t("hotkeyDesc"), render: (setting) => this.renderHotkey(setting) },
			{
				name: "Self-hosted LiveSync",
				desc: t("liveSyncWarning"),
				visible: () => p.liveSyncKeepsRunning() === false,
			},
			{
				name: t("reconnectName"),
				desc: t("reconnectDesc"),
				control: { type: "toggle", key: "reconnectLiveSync" },
				visible: () => p.liveSyncInstalled(),
			},
		];
	}

	getControlValue(key: string): unknown {
		return isToggleKey(key) ? this.plugin.settings[key] : undefined;
	}

	async setControlValue(key: string, value: unknown): Promise<void> {
		if (!isToggleKey(key) || typeof value !== "boolean") return;
		this.plugin.settings[key] = value;
		await this.plugin.saveSettings(key === "autostart" ? value : undefined);
		// The status line under "Start with Windows" depends on what was just written.
		if (key === "autostart") this.update();
	}

	hide(): void {
		this.plugin.resumeHotkey();
	}

	private renderHotkey(setting: Setting): void {
		const p = this.plugin;
		const s = p.hotkeyState;
		const desc = createFragment((f) => {
			f.appendText(t("hotkeyDesc"));
			f.createEl("br");
			if (s.kind === "ok") f.appendText(t("hotkeyActive").replace("{acc}", displayHotkey(s.acc)));
			else if (s.kind === "off") f.appendText(t("hotkeyOff"));
			else f.createSpan({ text: `⚠️ ${hotkeyProblem(s)}`, cls: "mod-warning" });
		});
		setting.setDesc(desc);
		// Why a combination was just refused. Shown in the row itself: with the settings in
		// their own window a Notice comes up in the main window, behind it.
		const refusedEl = setting.descEl.createDiv({ cls: "mod-warning" });
		const refuse = (msg: string) => {
			refusedEl.setText(`⚠️ ${msg}`);
			new Notice(msg, 10000);
		};
		const save = async (acc: string, notify: boolean) => {
			p.settings.hotkey = acc;
			await p.saveSettings();
			p.applyHotkey(notify);
			// Obsidian focuses the first control of a re-rendered row that had the focus. After a
			// click on the reset or clear button that is the hotkey box, which would start
			// recording (and suspend the hotkey just set).
			setting.settingEl.querySelector<HTMLElement>(":focus")?.blur();
			this.update();
		};

		let recording = false;
		// Keys whose keydown we saw. Windows swallows the keydown of a combination another
		// program has registered, so a keyup without its keydown means "taken".
		const downCodes = new Set<string>();
		setting.addText((tx) => {
			const input = tx.inputEl;
			input.readOnly = true;
			input.addClass("boot-to-tray-hotkey-input");
			const showCurrent = () => {
				input.value = p.settings.hotkey ? displayHotkey(p.settings.hotkey) : "";
				input.placeholder = t("hotkeyClickToSet");
			};
			showCurrent();
			input.addEventListener("focus", () => {
				recording = true;
				downCodes.clear();
				p.suspendHotkey();
				refusedEl.empty();
				input.value = "";
				input.placeholder = t("hotkeyPress");
			});
			input.addEventListener("blur", () => {
				if (!recording) return;
				recording = false;
				p.resumeHotkey();
				showCurrent();
			});
			input.addEventListener("keyup", (e: KeyboardEvent) => {
				if (!recording) return;
				const r = acceleratorFromEvent(e);
				if (r.kind !== "ok" || downCodes.has(e.code)) {
					downCodes.delete(e.code);
					return;
				}
				e.preventDefault();
				e.stopPropagation();
				input.value = "";
				input.placeholder = t("hotkeyPickAnother");
				refuse(t("hotkeyTakenNow").replace("{acc}", displayHotkey(r.accelerator)));
			});
			input.addEventListener("keydown", (e: KeyboardEvent) => {
				e.preventDefault();
				e.stopPropagation();
				downCodes.add(e.code);
				if (e.key === "Escape") {
					input.blur();
					return;
				}
				const r = acceleratorFromEvent(e);
				if (r.kind === "modifier-only") return;
				if (r.kind === "needs-modifier") {
					input.placeholder = t("hotkeyNeedsModifier");
					return;
				}
				if (r.kind === "unsupported") {
					input.placeholder = t("hotkeyUnsupported");
					return;
				}
				if (isReservedShortcut(r.accelerator)) {
					if (e.repeat) return;
					input.placeholder = t("hotkeyUnsupported");
					refuse(t("hotkeyReserved").replace("{acc}", displayHotkey(r.accelerator)));
					return;
				}
				recording = false;
				// Leave the box before the row re-renders: Obsidian refocuses a re-rendered row
				// that had the focus, which would start a new recording (and catch this keyup).
				input.blur();
				void save(r.accelerator, true);
			});
		});
		setting.addExtraButton((b) =>
			b
				.setIcon("rotate-ccw")
				.setTooltip(t("hotkeyReset"))
				.onClick(() => void save(DEFAULT_HOTKEY, true)),
		);
		setting.addExtraButton((b) =>
			b
				.setIcon("x")
				.setTooltip(t("hotkeyClear"))
				.onClick(() => void save("", false)),
		);
	}

	private autostartDesc(): string {
		const s = this.plugin.loginItemState();
		if (!this.plugin.settings.autostart) return t("autostartDesc");
		if (s.willLaunch) return `${t("autostartDesc")} ${t("autostartOn")}`;
		if (s.registered) return `${t("autostartDesc")} ${t("autostartBlocked")}`;
		return `${t("autostartDesc")} ${t("autostartMissing")}`;
	}
}

function isToggleKey(key: string): key is ToggleKey {
	return key === "autostart" || key === "startHidden" || key === "closeToTray" || key === "reconnectLiveSync";
}
