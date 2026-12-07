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
	autostartBlocked: "Status: registered, but disabled in Task Manager > Startup apps. Enable it there, or switch this off and on again.",
	autostartMissing: "Status: the startup entry is missing. Toggle this off and on again.",
	startHiddenName: "Start in the tray",
	startHiddenDesc: "When Obsidian is opened at sign-in, hide the window to the tray (it may flash for a moment while loading). Opening Obsidian yourself still shows the window.",
	closeToTrayName: "Close to the tray",
	closeToTrayDesc: "The close button (X) hides the window to the tray instead of quitting. Quit from the tray icon's menu.",
	liveSyncWarning:
		"Self-hosted LiveSync stops syncing while the window is hidden. Turn on \"Keep replication active in the background\" in its sync settings.",
	hotkeyName: "Show/hide hotkey",
	hotkeyDesc:
		"Works everywhere, even while Obsidian is hidden in the tray: brings the window to the front, or hides it when it is already in front. Click the box and press a key combination.",
	hotkeyActive: "Current: {acc} (active).",
	hotkeyOff: "Current: none.",
	hotkeyClickToSet: "Click, then press keys",
	hotkeyPress: "Press a key combination…",
	hotkeyNeedsModifier: "Add Ctrl, Alt or Win (F1–F24 also work alone)",
	hotkeyUnsupported: "That key can't be used, try another",
	hotkeyPickAnother: "Taken, press another combination…",
	hotkeyTakenNow: "{acc} is already used by another program. Pick another combination.",
	hotkeyReset: "Back to Ctrl + Alt + O",
	hotkeyClear: "Turn the hotkey off",
	hotkeyTaken: "{acc} is already used by another program, so it is not active. Pick another combination in Boot to Tray's settings.",
	hotkeyObsidian:
		"{acc} is already Obsidian's hotkey for \"{command}\", so it is not active. Pick another combination, or change that one under Settings → Hotkeys.",
	hotkeyReserved:
		"{acc} is a standard editing shortcut (copy, paste, undo and the like). As a system-wide hotkey it would stop working in every program, so it is not active. Pick another combination.",
	hotkeyInvalid: "\"{acc}\" is not a valid key combination. Set it again in Boot to Tray's settings.",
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
	autostartBlocked: "状态：已登记，但在任务管理器的「启动」里被禁用了。到那里重新启用，或者把这个开关关掉再打开。",
	autostartMissing: "状态：开机启动项不见了，把这个开关关掉再打开一次。",
	startHiddenName: "开机后直接进托盘",
	startHiddenDesc: "开机自动打开时把窗口收进右下角托盘（加载时窗口可能闪一下）。自己手动打开 Obsidian 时照常显示窗口。",
	closeToTrayName: "点 × 关到托盘",
	closeToTrayDesc: "点右上角 × 时窗口缩到托盘，不退出。要真正退出，右键托盘图标选「退出 Obsidian」。",
	liveSyncWarning:
		"Self-hosted LiveSync 在窗口隐藏时会停止同步。请到它的同步设置里打开「Keep replication active in the background」。",
	hotkeyName: "呼出快捷键",
	hotkeyDesc: "在任何软件里都能用，Obsidian 藏在托盘时也行：按一下把窗口叫到最前面；窗口已经在最前面时再按一下，藏回托盘。点一下右边的框，再按想要的组合键。",
	hotkeyActive: "当前：{acc}（已生效）。",
	hotkeyOff: "当前：未设置。",
	hotkeyClickToSet: "点这里，再按组合键",
	hotkeyPress: "请按下组合键…",
	hotkeyNeedsModifier: "要带 Ctrl、Alt 或 Win（F1–F24 可以单独用）",
	hotkeyUnsupported: "这个键用不了，换一个",
	hotkeyPickAnother: "被占用了，请换一个组合键…",
	hotkeyTakenNow: "{acc} 已经被别的软件占用了，请换一个组合键。",
	hotkeyReset: "恢复成 Ctrl + Alt + O",
	hotkeyClear: "关掉呼出快捷键",
	hotkeyTaken: "{acc} 已经被别的软件占用了，这次没生效。请到 Boot to Tray 的设置里换一个组合键。",
	hotkeyObsidian: "{acc} 和 Obsidian 里「{command}」的快捷键重复了，这次没生效。请换一个组合键，或者到 设置 → 快捷键 里把那个改掉。",
	hotkeyReserved: "{acc} 是复制、粘贴、撤销这类通用快捷键，设成呼出快捷键后它在所有软件里都会失灵，所以没有启用。请换一个组合键。",
	hotkeyInvalid: "「{acc}」不是有效的组合键，请到 Boot to Tray 的设置里重新设一次。",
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
