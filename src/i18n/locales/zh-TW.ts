import type { Strings } from "./en";

/** 繁體中文（台灣） */
export const zhTW: Strings = {
	noRemote: "Boot to Tray：這個版本的 Obsidian 沒有提供視窗 API，外掛程式未啟用。",
	trayShow: "顯示 Obsidian",
	trayHide: "隱藏到系統匣",
	trayQuit: "結束 Obsidian",
	trayFailed: "Boot to Tray：無法建立系統匣圖示。",
	autostartFailed: "Boot to Tray：無法更新 Windows 啟動項目。",
	windowsOnly: "Boot to Tray 僅適用於 Windows 版 Obsidian。",
	autostartName: "隨 Windows 啟動",
	autostartDesc: "登入 Windows 時自動開啟 Obsidian。",
	autostartOn: "狀態：已開啟。",
	autostartBlocked: "狀態：已註冊，但在工作管理員 > 啟動應用程式中被停用。請在該處重新啟用，或將此開關關閉後再開啟。",
	autostartMissing: "狀態：找不到啟動項目。請將此開關關閉後再開啟。",
	startHiddenName: "在系統匣中啟動",
	startHiddenDesc: "登入時自動開啟 Obsidian 後，將視窗隱藏到系統匣（載入時視窗可能會閃現一下）。自行開啟 Obsidian 時，視窗仍會正常顯示。",
	closeToTrayName: "關閉到系統匣",
	closeToTrayDesc: "按下關閉按鈕 (X) 時，視窗會隱藏到系統匣，而不是結束程式。若要結束，請使用系統匣圖示的選單。",
	liveSyncWarning:
		"視窗隱藏時，Self-hosted LiveSync 會停止同步。請在其同步設定中開啟「Keep replication active in the background」。",
	reconnectName: "自動重新連線 Self-hosted LiveSync",
	reconnectDesc:
		"LiveSync 連不上伺服器後（例如開機時網路還沒就緒）會一直中斷、不再重試。開啟這項後，外掛會在背景把它的即時同步重新接上，不會動到視窗。伺服器一直連不上時，會逐漸拉長間隔再試（最長 15 分鐘）。",
	hotkeyName: "顯示/隱藏快速鍵",
	hotkeyDesc:
		"在任何地方都能使用，即使 Obsidian 隱藏在系統匣中也一樣：將視窗帶到最前面，若視窗已在最前面則將其隱藏。請點一下輸入框，再按下按鍵組合。",
	hotkeyActive: "目前：{acc}（已啟用）。",
	hotkeyOff: "目前：無。",
	hotkeyClickToSet: "點一下，然後按下按鍵",
	hotkeyPress: "請按下按鍵組合…",
	hotkeyNeedsModifier: "請加上 Ctrl、Alt 或 Win（F1–F24 可單獨使用）",
	hotkeyUnsupported: "無法使用這個按鍵，請換一個",
	hotkeyPickAnother: "已被佔用，請按下其他組合…",
	hotkeyTakenNow: "{acc} 已被其他程式佔用，請選擇其他組合。",
	hotkeyReset: "還原為 Ctrl + Alt + O",
	hotkeyClear: "關閉快速鍵",
	hotkeyTaken: "{acc} 已被其他程式佔用，因此未啟用。請在 Boot to Tray 的設定中選擇其他組合。",
	hotkeyObsidian:
		"{acc} 已是 Obsidian 中「{command}」的快速鍵，因此未啟用。請選擇其他組合，或在 設定 → 快速鍵 中變更該項目。",
	hotkeyReserved:
		"{acc} 是標準的編輯快速鍵（複製、貼上、復原等）。若設為全域快速鍵，它在所有程式中都會失效，因此未啟用。請選擇其他組合。",
	hotkeyInvalid: "「{acc}」不是有效的按鍵組合。請在 Boot to Tray 的設定中重新設定。",
};
