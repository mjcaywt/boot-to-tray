# Boot to Tray

Keep Obsidian for Windows running quietly in the system tray.

- **Start with Windows** – Obsidian opens when you sign in.
- **Start in the tray** – that sign-in launch goes straight to the tray icon (the window may flash for a moment while Obsidian loads, about half a second on a typical PC). Opening Obsidian yourself still shows the window as usual.
- **Close to the tray** – the close button (X) hides the window instead of quitting, so background work such as sync keeps going.
- **Show/hide hotkey** – a system-wide key combination (default `Ctrl + Alt + O`, your choice) brings the window to the front from any program, or hides it when it is already in front (and gives the keyboard back to the program you were using). If the combination is already used by another program or by one of Obsidian's own hotkeys, the plugin tells you and leaves it off; copy/paste-style shortcuts such as `Ctrl + C` are refused.
- **Tray icon** – left-click shows or hides the window; right-click for *Show Obsidian*, *Hide to tray* and *Quit Obsidian*.
- Opening Obsidian again, an `obsidian://` link or a note file of this vault while it is hidden brings the existing window back.
- Commands *Hide to tray* and *Show window* for Obsidian's own hotkeys.

Windows only. Desktop only. Tested with Obsidian 1.15.1 on Windows 10.

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| Start with Windows | off | Adds a startup entry named `Obsidian (Boot to Tray)` for your Windows user. If you disable that entry in Task Manager, the plugin leaves it disabled; switching this setting off and on again re-enables it. |
| Start in the tray | on | The startup entry passes `--boot-to-tray-hidden`; when Obsidian starts with it, the window is hidden as soon as the plugin loads. |
| Close to the tray | on | X hides the window. Quit from the tray menu. Windows restart and shutdown are not blocked. |
| Show/hide hotkey | `Ctrl + Alt + O` | Click the box and press a combination (it needs Ctrl, Alt or Win; F1–F24 also work alone). The arrow button restores the default, the cross turns the hotkey off. A combination that is taken is refused with a message, and so are standard editing shortcuts (`Ctrl + C`, `Ctrl + V`, `Ctrl + Z` and the like), which would stop working in every program. If another program grabs the hotkey before Obsidian starts, a Windows notification tells you. Holding the keys down counts as one press. |

Turn **Start with Windows** off before you uninstall the plugin, otherwise the startup entry stays and Obsidian keeps opening at sign-in (with its window visible).

## Self-hosted LiveSync users

Self-hosted LiveSync pauses replication while the window is hidden. Turn on **Keep replication active in the background** in its sync settings, or your vault will not sync while Obsidian sits in the tray. The settings tab of this plugin warns you when that option is off.

## Privacy and system access

The plugin makes no network requests and does not read or write your notes. It uses Electron's window, tray, global-shortcut and login-item APIs through `@electron/remote`, which is how Obsidian plugins reach the desktop shell:

- `app.setLoginItemSettings` / `app.getLoginItemSettings` to add, remove and check its own startup entry (`HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, value `Obsidian (Boot to Tray)`).
- `globalShortcut.register` / `unregister` for the show/hide hotkey only.
- `Tray`, `Menu`, `BrowserWindow.hide/show` for the tray icon and the window.

## Installing by hand

Copy `main.js` and `manifest.json` from the latest release into `<your vault>/.obsidian/plugins/boot-to-tray/`, restart Obsidian, then enable **Boot to Tray** under *Settings → Community plugins*.

---

## 中文说明

让 Windows 上的 Obsidian 安静地待在右下角托盘里。

- **开机自动启动**：登录 Windows 时自动打开 Obsidian。
- **开机后直接进托盘**：开机这次只出现托盘图标（Obsidian 加载时窗口可能闪一下，一般电脑上约半秒）。自己手动打开 Obsidian 时照常显示窗口。
- **点 × 关到托盘**：点关闭按钮时窗口缩到托盘，不退出，同步等后台工作照常进行。
- **呼出快捷键**：默认 Ctrl + Alt + O，可以自己改。在任何软件里按一下把窗口叫到最前面，窗口已经在最前面时再按一下藏回托盘。组合键被别的软件或 Obsidian 自己的快捷键占用时会提醒你，并且不生效；Ctrl + C、Ctrl + V 这类通用快捷键不让设（设了会让它们在所有软件里失灵）。
- **托盘图标**：左键显示或隐藏窗口；右键菜单有「显示 Obsidian」「隐藏到托盘」「退出 Obsidian」。
- 藏在托盘时再双击 Obsidian 图标、点 obsidian:// 链接或双击这个库里的笔记文件，会直接把原来的窗口叫出来。

用 Self-hosted LiveSync 同步的话，要在它的同步设置里打开「Keep replication active in the background」，否则窗口隐藏时不同步。

卸载插件前先关掉「开机自动启动」，不然开机启动项会留在系统里。
