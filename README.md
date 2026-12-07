# Boot to Tray

Keep Obsidian for Windows running quietly in the system tray.

- **Start with Windows** – Obsidian opens when you sign in.
- **Start in the tray** – that sign-in launch stays hidden; only the tray icon appears. Opening Obsidian yourself still shows the window as usual.
- **Close to the tray** – the close button (X) hides the window instead of quitting, so background work such as sync keeps going.
- **Tray icon** – left-click shows or hides the window; right-click for *Show Obsidian*, *Hide to tray* and *Quit Obsidian*.
- Opening Obsidian again while it is hidden brings the existing window back instead of the vault picker.
- Commands *Hide to tray* and *Show window* for your own hotkeys.

Windows only. Desktop only. Tested with Obsidian 1.15.1 on Windows 10.

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| Start with Windows | off | Adds a startup entry named `Obsidian (Boot to Tray)` for your Windows user. The status line tells you if Task Manager has disabled it. |
| Start in the tray | on | The startup entry passes `--boot-to-tray-hidden`; when Obsidian starts with it, the window is hidden right away. |
| Close to the tray | on | X hides the window. Quit from the tray menu. Windows shutdown, restart and sign-out are never blocked. |

Turn **Start with Windows** off before you uninstall the plugin, otherwise the startup entry stays and Obsidian keeps opening at sign-in (with its window visible).

## Self-hosted LiveSync users

Self-hosted LiveSync pauses replication while the window is hidden. Turn on **Keep replication active in the background** in its sync settings, or your vault will not sync while Obsidian sits in the tray. The settings tab of this plugin warns you when that option is off.

## Privacy and system access

The plugin makes no network requests and does not read or write your notes. It uses Electron's window, tray and login-item APIs through `@electron/remote`, which is how Obsidian plugins reach the desktop shell:

- `app.setLoginItemSettings` / `app.getLoginItemSettings` to add, remove and check its own startup entry (`HKCU\Software\Microsoft\Windows\CurrentVersion\Run`, value `Obsidian (Boot to Tray)`).
- `Tray`, `Menu`, `BrowserWindow.hide/show` for the tray icon and the window.

## Installing by hand

Copy `main.js` and `manifest.json` from the latest release into `<your vault>/.obsidian/plugins/boot-to-tray/`, restart Obsidian, then enable **Boot to Tray** under *Settings → Community plugins*.

---

## 中文说明

让 Windows 上的 Obsidian 安静地待在右下角托盘里。

- **开机自动启动**：登录 Windows 时自动打开 Obsidian。
- **开机后直接进托盘**：开机这次不弹窗口，只出现托盘图标。自己手动打开 Obsidian 时照常显示窗口。
- **点 × 关到托盘**：点关闭按钮时窗口缩到托盘，不退出，同步等后台工作照常进行。
- **托盘图标**：左键显示或隐藏窗口；右键菜单有「显示 Obsidian」「隐藏到托盘」「退出 Obsidian」。
- 藏在托盘时再双击 Obsidian 图标，会直接把原来的窗口叫出来，不会弹出选库窗口。

用 Self-hosted LiveSync 同步的话，要在它的同步设置里打开「Keep replication active in the background」，否则窗口隐藏时不同步。

卸载插件前先关掉「开机自动启动」，不然开机启动项会留在系统里。
