# Boot to Tray

Start with Windows straight into the system tray, close the window to the tray instead of quitting, and show it with a global hotkey.

[![GitHub release](https://img.shields.io/github/v/release/mjcaywt/boot-to-tray?sort=semver)](https://github.com/mjcaywt/boot-to-tray/releases/latest)
[![License: MIT](https://img.shields.io/github/license/mjcaywt/boot-to-tray)](LICENSE)
[![Downloads](https://img.shields.io/github/downloads/mjcaywt/boot-to-tray/total)](https://github.com/mjcaywt/boot-to-tray/releases)
[![Obsidian: desktop, Windows only](https://img.shields.io/badge/Obsidian-desktop%2C%20Windows%20only-7C3AED?logo=obsidian&logoColor=white)](https://obsidian.md)

English | [简体中文](README.zh-CN.md)

A plugin for [Obsidian](https://obsidian.md) on Windows. It keeps Obsidian running in the notification area (system tray) so sync and other background work carry on while the window is out of the way.

## Features

- **Start with Windows**: adds a startup entry for your Windows user, so Obsidian opens when you sign in.
- **Start in the tray**: that sign-in launch hides the window as soon as the plugin loads. Opening Obsidian yourself still shows the window.
- **Close to the tray**: the close button (X), Alt+F4 and the taskbar's **Close window** hide the window instead of quitting, so background work such as sync keeps running. Windows restart and shutdown are never blocked.
- **Show/hide hotkey**: one system-wide key combination (default `Ctrl + Alt + O`) brings Obsidian to the front from any program and hides it again.
- **Tray icon**: left-click shows or hides the window; right-click opens a small menu.
- **No second window**: while Obsidian is hidden, starting it again, opening an `obsidian://` link for this vault, or opening one of this vault's note files brings the existing window back instead of showing the vault picker.
- **Pop-out windows follow**: the settings window and pop-out windows hide and come back together with the main window.
- **Safe to turn off**: disabling the plugin brings a hidden window back and frees the hotkey.
- **Self-hosted LiveSync reconnect**: if LiveSync could not reach its server at start-up (for example because Windows signed in before the network was ready) and stays disconnected, its live sync is restarted in the background. The window is not touched.
- **11 languages**, following Obsidian's language setting.

## Screenshots

![Boot to Tray settings tab in English, with the Start with Windows, Start in the tray and Close to the tray toggles and the Show/hide hotkey box](docs/images/settings.png)

![Right-click menu of the Obsidian tray icon with Show Obsidian, Hide to tray and Quit Obsidian](docs/images/tray-menu.png)

## Installation

### From Obsidian's community plugins

Available after the plugin is approved for Obsidian's community directory.

1. Open **Settings → Community plugins** and turn on community plugins if you haven't yet.
2. Select **Browse**, search for **Boot to Tray**, then select **Install** and **Enable**.

### Manually

1. Download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/mjcaywt/boot-to-tray/releases/latest).
2. Put them in your vault's `.obsidian/plugins/boot-to-tray/` folder (create the folder if it doesn't exist).
3. In **Settings → Community plugins**, select the reload button next to **Installed plugins** (or restart Obsidian), then enable **Boot to Tray**.

To update, replace the three files and reload.

### With BRAT

1. Install and enable [BRAT](https://github.com/TfTHacker/obsidian42-brat).
2. In BRAT's settings, select **Add beta plugin** and enter `mjcaywt/boot-to-tray`.
3. Enable **Boot to Tray** under **Settings → Community plugins**.

After installing, open **Settings → Boot to Tray**. Close to the tray and the hotkey work right away; **Start with Windows** stays off until you turn it on.

## Settings

| Setting | Default | What it does |
| --- | --- | --- |
| Start with Windows | Off | Adds a per-user startup entry named `Obsidian (Boot to Tray)` under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`. A status line under the toggle shows whether Windows will run it at the next sign-in. If you disable the entry in **Task Manager → Startup apps**, the plugin leaves it disabled; switching this setting off and on again re-enables it. |
| Start in the tray | On | When Obsidian is started by that entry, the window is hidden as soon as the plugin loads. It may flash for about half a second first (see [FAQ](#the-window-flashes-at-sign-in)). Opening Obsidian yourself still shows the window. Only has an effect while Start with Windows is on. |
| Close to the tray | On | X, Alt+F4 and the taskbar's **Close window** (also on a minimized window) hide the window instead of quitting. Quit from the tray menu. When off, closing the window quits Obsidian as usual. |
| Show/hide hotkey | `Ctrl + Alt + O` | One system-wide key combination, see [below](#showhide-hotkey). The arrow button resets it to the default, the X button turns it off. |
| Reconnect Self-hosted LiveSync | On | Only shown when Self-hosted LiveSync is installed. Restarts its live sync when it stays disconnected, see [below](#self-hosted-livesync). |

Settings are stored per vault in `<vault>/.obsidian/plugins/boot-to-tray/data.json`. If you sync the `.obsidian` folder between PCs, the settings sync too. That includes Start with Windows, which then adds the startup entry on every PC the next time the vault opens there.

## Show/hide hotkey

- Press it in any program to bring Obsidian to the front, also when it is hidden in the tray. Press it again while Obsidian is in front to hide it; keyboard focus goes back to the program you were using before.
- Every press toggles, at most once every 0.15 s. Keeping the keys held down keeps switching the window between the front and the tray at that pace (after Windows' key-repeat delay, about half a second by default), so you don't have to let go to bring it back.
- To change it, click the box in the settings and press the new combination. It needs Ctrl, Alt or Win; F1–F24 also work on their own. Esc cancels.
- The line under the setting shows the current combination and whether it is active.

A combination is refused, with a message saying why, when it is:

- **Already registered by another program.** Detected while you record it, and again when Obsidian starts (a Windows notification if Obsidian is hidden, otherwise a notice in Obsidian).
- **One of Obsidian's own hotkeys.** The message names the command. Pick another combination or change that hotkey under **Settings → Hotkeys**.
- **A standard editing shortcut**: `Ctrl+C`, `Ctrl+X`, `Ctrl+V`, `Ctrl+Shift+V`, `Ctrl+Z`, `Ctrl+Shift+Z`, `Ctrl+Y`, `Ctrl+A`, `Ctrl+Insert`, `Ctrl+Backspace`, `Ctrl+Delete`, and Ctrl or Ctrl+Shift with the arrow keys, Home or End. As a system-wide hotkey these would stop working in every program.

Limits:

- Programs that read keys through low-level keyboard hooks (some games, some input methods) can't be detected. If the hotkey stops working while such a program runs, pick another combination.
- If two open vaults use the plugin with the same combination, the vault opened last owns it.
- The hotkey works only while Obsidian is running.

## Tray icon

The icon is Obsidian's own; its tooltip reads `Obsidian - <vault name>`.

- **Left-click**: show the window, or hide it if it is visible.
- **Right-click**: **Show Obsidian**, **Hide to tray**, **Quit Obsidian**. Quit closes the whole app, including other open vaults.

Windows may put a new icon in the overflow area behind the **^** arrow on the taskbar. Drag it onto the taskbar to keep it in view.

## Self-hosted LiveSync

[Self-hosted LiveSync](https://github.com/vrtmrz/obsidian-livesync) pauses replication while Obsidian's window is hidden, unless **Keep replication active in the background** is turned on in its sync settings. That option is desktop only and off by default. Turn it on on every PC where Obsidian sits in the tray, otherwise the vault doesn't sync while hidden.

Boot to Tray shows a warning in its settings tab when it can read that option and finds it off. The check relies on LiveSync's internals, so check the option yourself as well.

When LiveSync's live sync can't reach the server as it starts (Obsidian opened at sign-in before the network, Wi-Fi or a VPN was ready, or the server was down), LiveSync stays disconnected and only tries again after Windows reports the network coming back, which never happens if the PC stayed online. With **Reconnect Self-hosted LiveSync** on, Boot to Tray looks at LiveSync's connection state every 30 seconds. When it is still disconnected on the next look, the plugin asks LiveSync to start its live sync again, the same call LiveSync makes itself when it resumes. If the server is still unreachable, it tries again after 1, 2, 4 and 8 minutes, then every 15 minutes, until the connection is back. Nothing happens while LiveSync is not in LiveSync mode, is paused, or is paused on purpose because the window is hidden and the background option above is off. The window is never shown, focused or restarted for this. This also relies on LiveSync's internals (tested with LiveSync 1.0.54); with a LiveSync version that works differently it does nothing.

## Privacy & permissions

- No network requests, no telemetry.
- Does not read or write your notes.
- Settings are stored in the plugin's `data.json` in your vault.

The plugin reaches the desktop shell through Electron APIs (via `@electron/remote`, as Obsidian plugins do) and touches only the following:

| What it uses | What for |
| --- | --- |
| Window show / hide / focus (`BrowserWindow`) | Hiding and showing the main window, the settings window and pop-out windows |
| `Tray`, `Menu` | The tray icon and its menu |
| `globalShortcut` | Registering its one show/hide hotkey, nothing else |
| `app.setLoginItemSettings` / `app.getLoginItemSettings` | Adding, removing and checking its own startup entry only |
| App events (relaunch, new window) | Bringing the hidden window back when Obsidian is started again or a link or note of this vault is opened |
| Obsidian's hotkey list | Detecting clashes with Obsidian's hotkeys |
| Vault name and folder path | The tray tooltip, and telling whether an `obsidian://` link or note file belongs to this vault |
| Self-hosted LiveSync's background option (read only, if installed) | The warning in the settings tab |
| Self-hosted LiveSync's settings, state and live-sync start call (if installed and Reconnect Self-hosted LiveSync is on) | Restarting LiveSync's live sync when it stays disconnected |
| One synchronous Electron IPC call, `is-quitting` (Obsidian's own channel; the community directory lists it as "Electron IPC") | Asking Obsidian whether it is quitting or restarting for an update, so that closing to the tray never blocks a real quit |

## Compatibility

- Obsidian desktop 1.13.0 or later. Not available on mobile.
- Windows 10 and 11. Tested with Obsidian 1.15.1 on Windows 10.
- On macOS and Linux the plugin does nothing; its settings tab says it only works on Windows.
- Other plugins that also add a tray icon or change what closing the window does can interfere. If something behaves oddly, try with them turned off.

## Languages

The interface follows Obsidian's language (**Settings → General → Language**):

English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español, Português (Brasil), Русский, Italiano.

Other languages fall back to English. Corrections and new languages are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md#translations).

## FAQ

### The window flashes at sign-in

Expected. Obsidian creates and shows its window before it loads any plugin, so the plugin can only hide it once it runs. That takes about 0.4–0.5 seconds; a plugin can't avoid it.

### The hotkey does nothing

Open **Settings → Boot to Tray** and read the line under **Show/hide hotkey**.

- A warning means the combination is taken by another program or an Obsidian hotkey. Pick another one.
- If it says the hotkey is active but pressing it does nothing, a program with a low-level keyboard hook (a game, an input method) may be catching it first. Try another combination.
- The hotkey works only while Obsidian is running.

### Windows says "Obsidian is preventing shutdown"

That should never happen: while Windows restarts, shuts down or signs out, the plugin lets every close through. If you see it, please [report a bug](https://github.com/mjcaywt/boot-to-tray/issues/new/choose).

### The "Hide to tray" and "Show window" commands are gone

They were removed in 1.2.0; the global hotkey and the tray icon do the same. Hotkeys you had bound to them simply stop doing anything. Remove them under **Settings → Hotkeys**.

### I use several vaults

- Each vault with the plugin enabled has its own settings and its own tray icon; the tooltip shows the vault name.
- If the vaults use the same hotkey combination, the vault opened last owns it. Give each vault its own combination if you want one per vault.
- All vaults share one startup entry. It starts Obsidian like the Start menu shortcut does, so Obsidian opens the vaults it normally opens. Only the vault where you switched **Start with Windows** on (on this PC) manages the entry: a vault that never had it on leaves the entry alone, and switching it off in any vault removes it.

### Does it work on macOS or Linux?

No. macOS has its own Dock and menu bar behavior for apps without an open window. Support for other systems isn't planned unless someone contributes it.

## Uninstalling

1. Turn **Start with Windows** off (in every vault where it is on).
2. Disable and uninstall the plugin under **Settings → Community plugins**.

If you skip step 1, the startup entry stays and Obsidian keeps opening at sign-in, with the window visible. To get rid of a leftover entry, disable it in **Task Manager → Startup apps**, or delete the `Obsidian (Boot to Tray)` value under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`.

Disabling the plugin while the window is hidden brings it back and frees the hotkey.

## Contributing

Bug reports, ideas, translations and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). For security issues, see [SECURITY.md](SECURITY.md).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE) © mjcaywt
