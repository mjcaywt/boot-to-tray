import type { Strings } from "./en";

/** Italiano */
export const it: Strings = {
	noRemote: "Boot to Tray: questa versione di Obsidian non espone l’API delle finestre, quindi il plugin non è attivo.",
	trayShow: "Mostra Obsidian",
	trayHide: "Nascondi nell’area di notifica",
	trayQuit: "Esci da Obsidian",
	trayFailed: "Boot to Tray: impossibile creare l’icona nell’area di notifica.",
	autostartFailed: "Boot to Tray: impossibile aggiornare la voce di avvio di Windows.",
	windowsOnly: "Boot to Tray funziona solo in Obsidian per Windows.",
	autostartName: "Avvia con Windows",
	autostartDesc: "Apre Obsidian quando accedi a Windows.",
	autostartOn: "Stato: attivo.",
	autostartBlocked:
		"Stato: la voce di avvio è registrata, ma è disabilitata in Gestione attività > App di avvio. Abilitala da lì, oppure disattiva e riattiva questa opzione.",
	autostartMissing: "Stato: la voce di avvio non esiste. Disattiva e riattiva questa opzione.",
	startHiddenName: "Avvia nell’area di notifica",
	startHiddenDesc:
		"Quando Obsidian viene aperto all’accesso, nasconde la finestra nell’area di notifica (durante il caricamento potrebbe comparire per un istante). Se apri Obsidian tu stesso, la finestra viene mostrata normalmente.",
	closeToTrayName: "Chiudi nell’area di notifica",
	closeToTrayDesc:
		"Il pulsante di chiusura (X) nasconde la finestra nell’area di notifica invece di uscire. Per uscire, usa il menu dell’icona nell’area di notifica.",
	liveSyncWarning:
		"Self-hosted LiveSync interrompe la sincronizzazione mentre la finestra è nascosta. Attiva «Keep replication active in the background» nelle sue impostazioni di sincronizzazione.",
	reconnectName: "Riconnetti Self-hosted LiveSync",
	reconnectDesc:
		"Se LiveSync non è riuscito a raggiungere il server (ad esempio perché Obsidian si è avviato prima che la rete fosse pronta) e resta disconnesso, la sua sincronizzazione live viene riavviata in background. La finestra non viene toccata. Finché il server resta irraggiungibile, riprova con pause sempre più lunghe (fino a 15 minuti).",
	hotkeyName: "Scorciatoia per mostrare/nascondere",
	hotkeyDesc:
		"Funziona ovunque, anche quando Obsidian è nascosto nell’area di notifica: porta la finestra in primo piano o la nasconde se lo è già. Clicca sulla casella e premi una combinazione di tasti.",
	hotkeyActive: "Attuale: {acc} (attiva).",
	hotkeyOff: "Attuale: nessuna.",
	hotkeyClickToSet: "Clicca, poi premi i tasti",
	hotkeyPress: "Premi una combinazione di tasti…",
	hotkeyNeedsModifier: "Aggiungi Ctrl, Alt o Win (F1–F24 funzionano anche da soli)",
	hotkeyUnsupported: "Questo tasto non è utilizzabile, provane un altro",
	hotkeyPickAnother: "Già in uso, premi un’altra combinazione…",
	hotkeyTakenNow: "La combinazione {acc} è già usata da un altro programma. Scegline un’altra.",
	hotkeyReset: "Torna a Ctrl + Alt + O",
	hotkeyClear: "Disattiva la scorciatoia",
	hotkeyTaken:
		"La combinazione {acc} è già usata da un altro programma, quindi non è attiva. Scegline un’altra nelle impostazioni di Boot to Tray.",
	hotkeyObsidian:
		"La combinazione {acc} è già la scorciatoia di Obsidian per «{command}», quindi non è attiva. Scegline un’altra oppure modifica quella in Impostazioni → Tasti di scelta rapida.",
	hotkeyReserved:
		"La combinazione {acc} è una scorciatoia di modifica standard (copia, incolla, annulla e simili). Come scorciatoia globale smetterebbe di funzionare in tutti i programmi, quindi non è attiva. Scegline un’altra.",
	hotkeyInvalid: "«{acc}» non è una combinazione di tasti valida. Impostala di nuovo nelle impostazioni di Boot to Tray.",
};
