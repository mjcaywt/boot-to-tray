/**
 * The small part of Electron's API this plugin uses. Obsidian exposes it through
 * @electron/remote but ships no type definitions for it, so these describe only what we call.
 */

/** Event listener of any signature (handlers declare the arguments they use). */
export type Listener = (...args: never[]) => void;

export interface Emitter {
	on(event: string, listener: Listener): unknown;
	removeListener(event: string, listener: Listener): unknown;
}

export interface PreventableEvent {
	preventDefault(): void;
}

export interface WebContents {
	getURL(): string;
	getOSProcessId(): number;
}

export interface ElectronWindow extends Emitter {
	readonly id: number;
	readonly webContents: WebContents;
	isDestroyed(): boolean;
	isVisible(): boolean;
	isMinimized(): boolean;
	isFocused(): boolean;
	show(): void;
	showInactive(): void;
	hide(): void;
	focus(): void;
	blur(): void;
	restore(): void;
	destroy(): void;
}

export interface NativeImage {
	isEmpty(): boolean;
}

export interface MenuItemOptions {
	label?: string;
	type?: "normal" | "separator";
	click?: () => void;
}

export interface Menu {
	readonly items: unknown[];
}

export interface Tray extends Emitter {
	setToolTip(text: string): void;
	setContextMenu(menu: Menu): void;
	displayBalloon(options: { iconType?: "none" | "info" | "warning" | "error"; title: string; content: string }): void;
	destroy(): void;
}

export interface LoginItemOptions {
	path: string;
	args: string[];
	name: string;
}

export interface LaunchItem {
	name: string;
	path: string;
	args: string[];
	enabled: boolean;
}

export interface LoginItemSettings {
	openAtLogin: boolean;
	executableWillLaunchAtLogin?: boolean;
	launchItems?: LaunchItem[];
}

export interface ElectronApp extends Emitter {
	readonly commandLine: {
		hasSwitch(name: string): boolean;
		removeSwitch(name: string): void;
	};
	getFileIcon(path: string, options: { size: "small" | "normal" | "large" }): Promise<NativeImage>;
	getLoginItemSettings(options: LoginItemOptions): LoginItemSettings;
	setLoginItemSettings(settings: LoginItemOptions & { openAtLogin: boolean; enabled?: boolean }): void;
	quit(): void;
}

export interface GlobalShortcut {
	register(accelerator: string, callback: () => void): boolean;
	unregister(accelerator: string): void;
	isRegistered(accelerator: string): boolean;
}

export interface Remote {
	app: ElectronApp;
	getCurrentWindow(): ElectronWindow;
	/** Main-process globals; used to reach the real object behind a remote proxy. */
	getGlobal(name: "Object"): { assign(target: object, source: object): unknown };
	BrowserWindow: { getAllWindows(): ElectronWindow[] };
	Tray: new (image: NativeImage) => Tray;
	Menu: { buildFromTemplate(template: MenuItemOptions[]): Menu };
	nativeImage: { createFromDataURL(dataUrl: string): NativeImage };
	globalShortcut: GlobalShortcut;
	process: { execPath: string; argv: string[]; uptime(): number };
}

export interface IpcRenderer {
	sendSync(channel: string): unknown;
}

type NodeRequire = (id: string) => unknown;

/** Obsidian's desktop renderer exposes Node's require on window. */
function nodeRequire(): NodeRequire | null {
	const req: unknown = (window as Window & { require?: unknown }).require;
	return typeof req === "function" ? (req as NodeRequire) : null;
}

export function getRemote(): Remote | null {
	const req = nodeRequire();
	if (!req) return null;
	try {
		return req("@electron/remote") as Remote;
	} catch {
		// older builds: electron.remote
	}
	try {
		return (req("electron") as { remote?: Remote }).remote ?? null;
	} catch {
		return null;
	}
}

export function getIpcRenderer(): IpcRenderer | null {
	const req = nodeRequire();
	if (!req) return null;
	try {
		return (req("electron") as { ipcRenderer?: IpcRenderer }).ipcRenderer ?? null;
	} catch {
		return null;
	}
}
