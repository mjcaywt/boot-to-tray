import type { Strings } from "./en";

/** 日本語 */
export const ja: Strings = {
	noRemote: "Boot to Tray：このバージョンの Obsidian ではウィンドウ API を利用できないため、プラグインは無効です。",
	trayShow: "Obsidian を表示",
	trayHide: "通知領域に格納",
	trayQuit: "Obsidian を終了",
	trayFailed: "Boot to Tray：通知領域のアイコンを作成できませんでした。",
	autostartFailed: "Boot to Tray：Windows のスタートアップ登録を更新できませんでした。",
	windowsOnly: "Boot to Tray は Windows 版の Obsidian でのみ動作します。",
	autostartName: "Windows と一緒に起動",
	autostartDesc: "Windows にサインインしたときに Obsidian を開きます。",
	autostartOn: "状態：オン。",
	autostartBlocked:
		"状態：登録済みですが、タスク マネージャー > スタートアップ アプリ で無効になっています。そちらで有効にするか、このスイッチを一度オフにして再度オンにしてください。",
	autostartMissing: "状態：スタートアップの登録が見つかりません。このスイッチを一度オフにして再度オンにしてください。",
	startHiddenName: "通知領域で起動",
	startHiddenDesc:
		"サインイン時に Obsidian が開かれたとき、ウィンドウを通知領域に隠します（読み込み中に一瞬表示されることがあります）。自分で Obsidian を開いた場合は、通常どおりウィンドウが表示されます。",
	closeToTrayName: "閉じるボタンで通知領域に格納",
	closeToTrayDesc:
		"閉じるボタン (X) を押すと、終了せずにウィンドウを通知領域に隠します。終了するときは、通知領域のアイコンのメニューから行ってください。",
	liveSyncWarning:
		"Self-hosted LiveSync は、ウィンドウが隠れている間は同期を停止します。同期設定で「Keep replication active in the background」をオンにしてください。",
	reconnectName: "Self-hosted LiveSync を自動で再接続",
	reconnectDesc:
		"LiveSync がサーバーに接続できず（例：ネットワークの準備が整う前に Obsidian が起動した）切断されたままになった場合、バックグラウンドでライブ同期を再開します。ウィンドウには触れません。サーバーに届かない間は、間隔を延ばしながら再試行します（最長 15 分）。",
	hotkeyName: "表示/非表示のホットキー",
	hotkeyDesc:
		"Obsidian が通知領域に隠れていても、どこからでも使えます。ウィンドウを前面に出し、すでに前面にあるときは隠します。入力ボックスをクリックして、キーの組み合わせを押してください。",
	hotkeyActive: "現在：{acc}（有効）。",
	hotkeyOff: "現在：なし。",
	hotkeyClickToSet: "クリックしてキーを押す",
	hotkeyPress: "キーの組み合わせを押してください…",
	hotkeyNeedsModifier: "Ctrl、Alt、Win のいずれかを加えてください（F1–F24 は単独でも使えます）",
	hotkeyUnsupported: "このキーは使えません。別のキーを試してください",
	hotkeyPickAnother: "使用中です。別の組み合わせを押してください…",
	hotkeyTakenNow: "{acc} は別のプログラムですでに使われています。別の組み合わせを選んでください。",
	hotkeyReset: "Ctrl + Alt + O に戻す",
	hotkeyClear: "ホットキーをオフにする",
	hotkeyTaken:
		"{acc} は別のプログラムですでに使われているため、無効です。Boot to Tray の設定で別の組み合わせを選んでください。",
	hotkeyObsidian:
		"{acc} はすでに Obsidian の「{command}」のホットキーとして使われているため、無効です。別の組み合わせを選ぶか、設定 → ホットキー でそちらを変更してください。",
	hotkeyReserved:
		"{acc} は標準的な編集ショートカット（コピー、貼り付け、元に戻すなど）です。システム全体のホットキーにすると、すべてのプログラムで使えなくなるため、無効です。別の組み合わせを選んでください。",
	hotkeyInvalid: "「{acc}」は有効なキーの組み合わせではありません。Boot to Tray の設定でもう一度設定してください。",
};
