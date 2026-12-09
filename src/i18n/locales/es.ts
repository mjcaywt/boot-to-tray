import type { Strings } from "./en";

/** Español */
export const es: Strings = {
	noRemote: "Boot to Tray: esta versión de Obsidian no expone la API de ventanas, por lo que el complemento está inactivo.",
	trayShow: "Mostrar Obsidian",
	trayHide: "Ocultar en el área de notificación",
	trayQuit: "Salir de Obsidian",
	trayFailed: "Boot to Tray: no se pudo crear el icono del área de notificación.",
	autostartFailed: "Boot to Tray: no se pudo actualizar la entrada de inicio de Windows.",
	windowsOnly: "Boot to Tray solo funciona en Obsidian para Windows.",
	autostartName: "Iniciar con Windows",
	autostartDesc: "Abre Obsidian cuando inicias sesión en Windows.",
	autostartOn: "Estado: activado.",
	autostartBlocked:
		"Estado: registrado, pero deshabilitado en Administrador de tareas > Aplicaciones de inicio. Habilítalo allí, o desactiva esta opción y vuelve a activarla.",
	autostartMissing: "Estado: falta la entrada de inicio. Desactiva esta opción y vuelve a activarla.",
	startHiddenName: "Iniciar en el área de notificación",
	startHiddenDesc:
		"Cuando Obsidian se abre al iniciar sesión, la ventana se oculta en el área de notificación (puede parpadear un momento mientras carga). Si abres Obsidian tú mismo, la ventana se muestra con normalidad.",
	closeToTrayName: "Cerrar en el área de notificación",
	closeToTrayDesc:
		"El botón de cierre (X) oculta la ventana en el área de notificación en lugar de salir. Para salir, usa el menú del icono del área de notificación.",
	liveSyncWarning:
		"Self-hosted LiveSync deja de sincronizar mientras la ventana está oculta. Activa «Keep replication active in the background» en sus ajustes de sincronización.",
	reconnectName: "Reconectar Self-hosted LiveSync",
	reconnectDesc:
		"Si LiveSync no pudo llegar a su servidor (por ejemplo, porque Obsidian se inició antes de que la red estuviera lista) y sigue desconectado, reinicia su sincronización en vivo en segundo plano. La ventana no se toca. Mientras el servidor siga inaccesible, vuelve a intentarlo con pausas cada vez más largas (hasta 15 minutos).",
	hotkeyName: "Atajo para mostrar/ocultar",
	hotkeyDesc:
		"Funciona en cualquier sitio, incluso con Obsidian oculto en el área de notificación: trae la ventana al frente, o la oculta si ya está delante. Haz clic en el cuadro y pulsa una combinación de teclas.",
	hotkeyActive: "Actual: {acc} (activo).",
	hotkeyOff: "Actual: ninguno.",
	hotkeyClickToSet: "Haz clic y pulsa las teclas",
	hotkeyPress: "Pulsa una combinación de teclas…",
	hotkeyNeedsModifier: "Añade Ctrl, Alt o Win (F1–F24 también funcionan solas)",
	hotkeyUnsupported: "No se puede usar esa tecla, prueba con otra",
	hotkeyPickAnother: "Ya está en uso, pulsa otra combinación…",
	hotkeyTakenNow: "La combinación {acc} ya la usa otro programa. Elige otra.",
	hotkeyReset: "Volver a Ctrl + Alt + O",
	hotkeyClear: "Desactivar el atajo",
	hotkeyTaken:
		"La combinación {acc} ya la usa otro programa, así que no está activa. Elige otra en los ajustes de Boot to Tray.",
	hotkeyObsidian:
		"La combinación {acc} ya es el atajo de Obsidian para «{command}», así que no está activa. Elige otra o cambia ese atajo en Preferencias → Atajos de teclado.",
	hotkeyReserved:
		"La combinación {acc} es un atajo de edición estándar (copiar, pegar, deshacer y similares). Como atajo global dejaría de funcionar en todos los programas, así que no está activa. Elige otra.",
	hotkeyInvalid: "«{acc}» no es una combinación de teclas válida. Vuelve a establecerla en los ajustes de Boot to Tray.",
};
