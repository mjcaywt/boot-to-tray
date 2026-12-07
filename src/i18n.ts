import * as obsidian from "obsidian";

const en = {
	noRemote: "Boot to Tray: this Obsidian build does not expose the window API, the plugin is inactive.",
	cmdHide: "Hide to tray",
	cmdShow: "Show window",
	trayShow: "Show Obsidian",
	trayHide: "Hide to tray",
	trayQuit: "Quit Obsidian",
	trayFailed: "Boot to Tray: could not create the tray icon.",
	autostartFailed: "Boot to Tray: could not update the Windows startup entry.",
	windowsOnly: "Boot to Tray only works in Obsidian for Windows.",
	autostartName: "Start with Windows",
	autostartDesc: "Open Obsidian when you sign in to Windows.",
	autostartOn: "Status: on.",
	autostartBlocked: "Status: registered, but disabled in Task Manager > Startup apps. Enable it there.",
	autostartMissing: "Status: the startup entry is missing. Toggle this off and on again.",
	startHiddenName: "Start in the tray",
	startHiddenDesc: "When Obsidian is opened at sign-in, keep the window hidden in the tray. Opening Obsidian yourself still shows the window.",
	closeToTrayName: "Close to the tray",
	closeToTrayDesc: "The close button (X) hides the window to the tray instead of quitting. Quit from the tray icon's menu.",
	liveSyncWarning:
		"Self-hosted LiveSync stops syncing while the window is hidden. Turn on \"Keep replication active in the background\" in its sync settings.",
};

type Strings = typeof en;

const zh: Strings = {
	noRemote: "Boot to Tray：这个版本的 Obsidian 拿不到窗口接口，插件没有生效。",
	cmdHide: "隐藏到托盘",
	cmdShow: "显示窗口",
	trayShow: "显示 Obsidian",
	trayHide: "隐藏到托盘",
	trayQuit: "退出 Obsidian",
	trayFailed: "Boot to Tray：托盘图标创建失败。",
	autostartFailed: "Boot to Tray：开机启动项写入失败。",
	windowsOnly: "Boot to Tray 只支持 Windows 版 Obsidian。",
	autostartName: "开机自动启动",
	autostartDesc: "登录 Windows 时自动打开 Obsidian。",
	autostartOn: "状态：已开启。",
	autostartBlocked: "状态：已登记，但在任务管理器的「启动应用」里被禁用了，要在那里重新启用。",
	autostartMissing: "状态：开机启动项不见了，把这个开关关掉再打开一次。",
	startHiddenName: "开机后直接进托盘",
	startHiddenDesc: "开机自动打开时不弹窗口，只在右下角托盘显示图标。自己手动打开 Obsidian 时照常显示窗口。",
	closeToTrayName: "点 × 关到托盘",
	closeToTrayDesc: "点右上角 × 时窗口缩到托盘，不退出。要真正退出，右键托盘图标选「退出 Obsidian」。",
	liveSyncWarning:
		"Self-hosted LiveSync 在窗口隐藏时会停止同步。请到它的同步设置里打开「Keep replication active in the background」。",
};

/** Obsidian's UI language; when the user never picked one it follows the system, so ask Obsidian. */
function isChinese(): boolean {
	try {
		const lang = typeof obsidian.getLanguage === "function" ? obsidian.getLanguage() : obsidian.moment.locale();
		return (lang ?? "").toLowerCase().startsWith("zh");
	} catch {
		return false;
	}
}

export function t(key: keyof Strings): string {
	return (isChinese() ? zh : en)[key];
}
