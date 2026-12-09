import type { Strings } from "./en";

/** 한국어 */
export const ko: Strings = {
	noRemote: "Boot to Tray: 이 Obsidian 빌드는 창 API를 제공하지 않아 플러그인이 비활성 상태입니다.",
	trayShow: "Obsidian 표시",
	trayHide: "알림 영역으로 숨기기",
	trayQuit: "Obsidian 종료",
	trayFailed: "Boot to Tray: 알림 영역 아이콘을 만들지 못했습니다.",
	autostartFailed: "Boot to Tray: Windows 시작 항목을 업데이트하지 못했습니다.",
	windowsOnly: "Boot to Tray는 Windows용 Obsidian에서만 작동합니다.",
	autostartName: "Windows와 함께 시작",
	autostartDesc: "Windows에 로그인할 때 Obsidian을 엽니다.",
	autostartOn: "상태: 켜짐.",
	autostartBlocked:
		"상태: 등록되어 있지만 작업 관리자 > 시작 앱에서 사용 안 함으로 설정되어 있습니다. 그곳에서 사용으로 바꾸거나, 이 스위치를 껐다가 다시 켜세요.",
	autostartMissing: "상태: 시작 항목이 없습니다. 이 스위치를 껐다가 다시 켜세요.",
	startHiddenName: "알림 영역에서 시작",
	startHiddenDesc:
		"로그인할 때 Obsidian이 열리면 창을 알림 영역으로 숨깁니다(로딩 중에 잠깐 보일 수 있습니다). 직접 Obsidian을 열면 창이 그대로 표시됩니다.",
	closeToTrayName: "알림 영역으로 닫기",
	closeToTrayDesc:
		"닫기 버튼(X)을 누르면 종료하지 않고 창을 알림 영역으로 숨깁니다. 종료하려면 알림 영역 아이콘의 메뉴를 사용하세요.",
	liveSyncWarning:
		"창이 숨겨져 있는 동안에는 Self-hosted LiveSync가 동기화를 멈춥니다. 동기화 설정에서 “Keep replication active in the background”를 켜세요.",
	reconnectName: "Self-hosted LiveSync 자동 재연결",
	reconnectDesc:
		"LiveSync가 서버에 연결하지 못하고(예: 네트워크가 준비되기 전에 Obsidian이 시작됨) 끊긴 상태로 남아 있으면 백그라운드에서 라이브 동기화를 다시 시작합니다. 창은 건드리지 않습니다. 서버에 계속 연결할 수 없으면 간격을 늘려 가며 다시 시도합니다(최대 15분).",
	hotkeyName: "표시/숨기기 단축키",
	hotkeyDesc:
		"Obsidian이 알림 영역에 숨겨져 있어도 어디서든 작동합니다. 창을 맨 앞으로 가져오고, 이미 맨 앞에 있으면 숨깁니다. 입력란을 클릭한 뒤 키 조합을 누르세요.",
	hotkeyActive: "현재: {acc} (활성).",
	hotkeyOff: "현재: 없음.",
	hotkeyClickToSet: "클릭한 뒤 키를 누르세요",
	hotkeyPress: "키 조합을 누르세요…",
	hotkeyNeedsModifier: "Ctrl, Alt 또는 Win을 함께 누르세요 (F1–F24는 단독으로도 사용 가능)",
	hotkeyUnsupported: "사용할 수 없는 키입니다. 다른 키를 눌러 보세요",
	hotkeyPickAnother: "이미 사용 중입니다. 다른 조합을 누르세요…",
	hotkeyTakenNow: "다른 프로그램이 이미 {acc} 조합을 사용하고 있습니다. 다른 조합을 선택하세요.",
	hotkeyReset: "Ctrl + Alt + O로 되돌리기",
	hotkeyClear: "단축키 끄기",
	hotkeyTaken:
		"다른 프로그램이 이미 {acc} 조합을 사용하고 있어 활성화되지 않았습니다. Boot to Tray 설정에서 다른 조합을 선택하세요.",
	hotkeyObsidian:
		"{acc} 조합은 이미 Obsidian의 “{command}” 단축키로 사용 중이어서 활성화되지 않았습니다. 다른 조합을 선택하거나, 설정 → 단축키에서 해당 단축키를 변경하세요.",
	hotkeyReserved:
		"{acc} 조합은 표준 편집 단축키(복사, 붙여넣기, 실행 취소 등)입니다. 시스템 전체 단축키로 쓰면 모든 프로그램에서 작동하지 않게 되므로 활성화되지 않았습니다. 다른 조합을 선택하세요.",
	hotkeyInvalid: "올바르지 않은 키 조합입니다: “{acc}”. Boot to Tray 설정에서 다시 지정하세요.",
};
