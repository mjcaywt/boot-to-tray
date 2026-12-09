import type { Strings } from "./en";

/** Português (Brasil) */
export const ptBR: Strings = {
	noRemote: "Boot to Tray: esta versão do Obsidian não expõe a API de janelas, então o plugin está inativo.",
	trayShow: "Mostrar o Obsidian",
	trayHide: "Ocultar na área de notificação",
	trayQuit: "Sair do Obsidian",
	trayFailed: "Boot to Tray: não foi possível criar o ícone da área de notificação.",
	autostartFailed: "Boot to Tray: não foi possível atualizar a entrada de inicialização do Windows.",
	windowsOnly: "O Boot to Tray só funciona no Obsidian para Windows.",
	autostartName: "Iniciar com o Windows",
	autostartDesc: "Abre o Obsidian quando você entra no Windows.",
	autostartOn: "Status: ativado.",
	autostartBlocked:
		"Status: registrado, mas desabilitado em Gerenciador de Tarefas > Aplicativos de inicialização. Habilite lá, ou desative esta opção e ative de novo.",
	autostartMissing: "Status: a entrada de inicialização não existe. Desative esta opção e ative de novo.",
	startHiddenName: "Iniciar na área de notificação",
	startHiddenDesc:
		"Quando o Obsidian é aberto ao entrar no Windows, oculta a janela na área de notificação (ela pode piscar por um instante durante o carregamento). Se você abrir o Obsidian manualmente, a janela aparece normalmente.",
	closeToTrayName: "Fechar na área de notificação",
	closeToTrayDesc:
		"O botão de fechar (X) oculta a janela na área de notificação em vez de sair. Para sair, use o menu do ícone na área de notificação.",
	liveSyncWarning:
		"O Self-hosted LiveSync para de sincronizar enquanto a janela está oculta. Ative “Keep replication active in the background” nas configurações de sincronização dele.",
	reconnectName: "Reconectar o Self-hosted LiveSync",
	reconnectDesc:
		"Se o LiveSync não conseguiu alcançar o servidor (por exemplo, porque o Obsidian abriu antes de a rede ficar pronta) e continua desconectado, reinicia a sincronização ao vivo em segundo plano. A janela não é tocada. Enquanto o servidor continuar inacessível, tenta de novo com pausas cada vez maiores (até 15 minutos).",
	hotkeyName: "Atalho para mostrar/ocultar",
	hotkeyDesc:
		"Funciona em qualquer lugar, mesmo com o Obsidian oculto na área de notificação: traz a janela para a frente ou a oculta se ela já estiver na frente. Clique na caixa e pressione uma combinação de teclas.",
	hotkeyActive: "Atual: {acc} (ativo).",
	hotkeyOff: "Atual: nenhum.",
	hotkeyClickToSet: "Clique e pressione as teclas",
	hotkeyPress: "Pressione uma combinação de teclas…",
	hotkeyNeedsModifier: "Adicione Ctrl, Alt ou Win (F1–F24 também funcionam sozinhas)",
	hotkeyUnsupported: "Essa tecla não pode ser usada, tente outra",
	hotkeyPickAnother: "Já em uso, pressione outra combinação…",
	hotkeyTakenNow: "A combinação {acc} já está em uso por outro programa. Escolha outra.",
	hotkeyReset: "Voltar para Ctrl + Alt + O",
	hotkeyClear: "Desativar o atalho",
	hotkeyTaken:
		"A combinação {acc} já está em uso por outro programa, então não está ativa. Escolha outra nas configurações do Boot to Tray.",
	hotkeyObsidian:
		"A combinação {acc} já é o atalho do Obsidian para “{command}”, então não está ativa. Escolha outra ou altere aquele atalho em Configurações → Atalhos.",
	hotkeyReserved:
		"A combinação {acc} é um atalho de edição padrão (copiar, colar, desfazer e similares). Como atalho global, ela deixaria de funcionar em todos os programas, então não está ativa. Escolha outra.",
	hotkeyInvalid: "“{acc}” não é uma combinação de teclas válida. Defina-a de novo nas configurações do Boot to Tray.",
};
