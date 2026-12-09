import type { Strings } from "./en";

/** Français */
export const fr: Strings = {
	noRemote: "Boot to Tray\u00a0: cette version d’Obsidian n’expose pas l’API de fenêtre, le module est inactif.",
	trayShow: "Afficher Obsidian",
	trayHide: "Masquer dans la zone de notification",
	trayQuit: "Quitter Obsidian",
	trayFailed: "Boot to Tray\u00a0: impossible de créer l’icône dans la zone de notification.",
	autostartFailed: "Boot to Tray\u00a0: impossible de mettre à jour l’entrée de démarrage de Windows.",
	windowsOnly: "Boot to Tray ne fonctionne que dans Obsidian pour Windows.",
	autostartName: "Démarrer avec Windows",
	autostartDesc: "Ouvre Obsidian à l’ouverture de session Windows.",
	autostartOn: "État\u00a0: activé.",
	autostartBlocked:
		"État\u00a0: enregistré, mais désactivé dans Gestionnaire des tâches > Applications de démarrage. Réactivez-le à cet endroit, ou désactivez puis réactivez cette option.",
	autostartMissing: "État\u00a0: l’entrée de démarrage est introuvable. Désactivez puis réactivez cette option.",
	startHiddenName: "Démarrer dans la zone de notification",
	startHiddenDesc:
		"Quand Obsidian s’ouvre à l’ouverture de session, la fenêtre est masquée dans la zone de notification (elle peut apparaître brièvement pendant le chargement). Si vous ouvrez Obsidian vous-même, la fenêtre s’affiche normalement.",
	closeToTrayName: "Fermer dans la zone de notification",
	closeToTrayDesc:
		"Le bouton de fermeture (X) masque la fenêtre dans la zone de notification au lieu de quitter. Pour quitter, utilisez le menu de l’icône dans la zone de notification.",
	liveSyncWarning:
		"Self-hosted LiveSync arrête la synchronisation tant que la fenêtre est masquée. Activez «\u00a0Keep replication active in the background\u00a0» dans ses paramètres de synchronisation.",
	reconnectName: "Reconnecter Self-hosted LiveSync",
	reconnectDesc:
		"Si LiveSync n'a pas pu joindre son serveur (par exemple parce qu'Obsidian a démarré avant que le réseau soit prêt) et reste déconnecté, sa synchronisation en direct est relancée en arrière-plan. La fenêtre n'est pas touchée. Tant que le serveur reste injoignable, de nouvelles tentatives ont lieu à intervalles croissants (jusqu'à 15 minutes).",
	hotkeyName: "Raccourci clavier afficher/masquer",
	hotkeyDesc:
		"Fonctionne partout, même quand Obsidian est masqué dans la zone de notification\u00a0: amène la fenêtre au premier plan, ou la masque si elle y est déjà. Cliquez dans le champ, puis appuyez sur une combinaison de touches.",
	hotkeyActive: "Actuel\u00a0: {acc} (actif).",
	hotkeyOff: "Actuel\u00a0: aucun.",
	hotkeyClickToSet: "Cliquez, puis appuyez sur les touches",
	hotkeyPress: "Appuyez sur une combinaison de touches…",
	hotkeyNeedsModifier: "Ajoutez Ctrl, Alt ou Win (F1–F24 fonctionnent aussi seules)",
	hotkeyUnsupported: "Cette touche est inutilisable, essayez-en une autre",
	hotkeyPickAnother: "Déjà prise, appuyez sur une autre combinaison…",
	hotkeyTakenNow: "La combinaison {acc} est déjà utilisée par un autre programme. Choisissez-en une autre.",
	hotkeyReset: "Revenir à Ctrl + Alt + O",
	hotkeyClear: "Désactiver le raccourci",
	hotkeyTaken:
		"La combinaison {acc} est déjà utilisée par un autre programme, elle n’est donc pas active. Choisissez-en une autre dans les paramètres de Boot to Tray.",
	hotkeyObsidian:
		"La combinaison {acc} est déjà le raccourci clavier d’Obsidian pour «\u00a0{command}\u00a0», elle n’est donc pas active. Choisissez-en une autre, ou modifiez celui-ci dans Paramètres → Raccourcis clavier.",
	hotkeyReserved:
		"La combinaison {acc} est un raccourci d’édition standard (copier, coller, annuler, etc.). En tant que raccourci global, elle cesserait de fonctionner dans tous les programmes, elle n’est donc pas active. Choisissez-en une autre.",
	hotkeyInvalid:
		"«\u00a0{acc}\u00a0» n’est pas une combinaison de touches valide. Définissez-la à nouveau dans les paramètres de Boot to Tray.",
};
