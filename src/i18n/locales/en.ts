/**
 * English, the source language. Every other locale must provide exactly these keys
 * (the Strings type enforces it). {acc} = a key combination, {command} = an Obsidian command name.
 */
export const en = {
	noRemote: "Boot to Tray: this Obsidian build does not expose the window API, the plugin is inactive.",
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
	reconnectName: "Reconnect Self-hosted LiveSync",
	reconnectDesc:
		"If LiveSync could not reach its server (for example because Obsidian started before the network was ready) and stays disconnected, restart its live sync in the background. The window is not touched. While the server stays unreachable, it tries again with growing pauses (up to 15 minutes).",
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

export type Strings = typeof en;
