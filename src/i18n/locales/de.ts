import type { Strings } from "./en";

/** Deutsch */
export const de: Strings = {
	noRemote: "Boot to Tray: Diese Obsidian-Version stellt die Fenster-API nicht bereit, die Erweiterung ist deshalb inaktiv.",
	trayShow: "Obsidian anzeigen",
	trayHide: "In den Infobereich ausblenden",
	trayQuit: "Obsidian beenden",
	trayFailed: "Boot to Tray: Das Symbol im Infobereich konnte nicht erstellt werden.",
	autostartFailed: "Boot to Tray: Der Windows-Autostarteintrag konnte nicht aktualisiert werden.",
	windowsOnly: "Boot to Tray funktioniert nur in Obsidian für Windows.",
	autostartName: "Mit Windows starten",
	autostartDesc: "Öffnet Obsidian, wenn du dich bei Windows anmeldest.",
	autostartOn: "Status: aktiv.",
	autostartBlocked:
		"Status: eingetragen, aber im Task-Manager unter Autostart-Apps deaktiviert. Aktiviere den Eintrag dort oder schalte dies aus und wieder ein.",
	autostartMissing: "Status: Der Autostarteintrag fehlt. Schalte dies aus und wieder ein.",
	startHiddenName: "Im Infobereich starten",
	startHiddenDesc:
		"Wird Obsidian bei der Anmeldung geöffnet, wird das Fenster im Infobereich ausgeblendet (es kann beim Laden kurz aufblitzen). Öffnest du Obsidian selbst, wird das Fenster weiterhin angezeigt.",
	closeToTrayName: "In den Infobereich schließen",
	closeToTrayDesc:
		"Die Schaltfläche zum Schließen (X) blendet das Fenster im Infobereich aus, statt Obsidian zu beenden. Beenden kannst du es über das Menü des Symbols im Infobereich.",
	liveSyncWarning:
		"Self-hosted LiveSync synchronisiert nicht, solange das Fenster ausgeblendet ist. Aktiviere in den Synchronisierungseinstellungen „Keep replication active in the background“.",
	reconnectName: "Self-hosted LiveSync neu verbinden",
	reconnectDesc:
		"Wenn LiveSync seinen Server nicht erreicht hat (zum Beispiel, weil Obsidian gestartet ist, bevor das Netzwerk bereit war) und getrennt bleibt, wird die Live-Synchronisierung im Hintergrund neu gestartet. Das Fenster bleibt unberührt. Solange der Server nicht erreichbar ist, folgen weitere Versuche in wachsenden Abständen (bis zu 15 Minuten).",
	hotkeyName: "Tastenkürzel zum Anzeigen/Ausblenden",
	hotkeyDesc:
		"Funktioniert überall, auch wenn Obsidian im Infobereich ausgeblendet ist: Holt das Fenster in den Vordergrund oder blendet es aus, wenn es bereits im Vordergrund ist. Klicke in das Feld und drücke eine Tastenkombination.",
	hotkeyActive: "Aktuell: {acc} (aktiv).",
	hotkeyOff: "Aktuell: keins.",
	hotkeyClickToSet: "Klicken, dann Tasten drücken",
	hotkeyPress: "Tastenkombination drücken…",
	hotkeyNeedsModifier: "Ctrl, Alt oder Win hinzufügen (F1–F24 funktionieren auch allein)",
	hotkeyUnsupported: "Diese Taste ist nicht möglich, wähle eine andere",
	hotkeyPickAnother: "Bereits belegt, andere Kombination drücken…",
	hotkeyTakenNow: "{acc} wird bereits von einem anderen Programm verwendet. Wähle eine andere Kombination.",
	hotkeyReset: "Zurück zu Ctrl + Alt + O",
	hotkeyClear: "Tastenkürzel deaktivieren",
	hotkeyTaken:
		"{acc} wird bereits von einem anderen Programm verwendet und ist deshalb nicht aktiv. Wähle in den Einstellungen von Boot to Tray eine andere Kombination.",
	hotkeyObsidian:
		"{acc} ist in Obsidian bereits das Tastenkürzel für „{command}“ und deshalb nicht aktiv. Wähle eine andere Kombination oder ändere jenes unter Einstellungen → Tastenkürzel.",
	hotkeyReserved:
		"{acc} ist ein Standardkürzel zum Bearbeiten (Kopieren, Einfügen, Rückgängig und Ähnliches). Als systemweites Tastenkürzel würde es in allen Programmen nicht mehr funktionieren und ist deshalb nicht aktiv. Wähle eine andere Kombination.",
	hotkeyInvalid: "„{acc}“ ist keine gültige Tastenkombination. Lege sie in den Einstellungen von Boot to Tray neu fest.",
};
