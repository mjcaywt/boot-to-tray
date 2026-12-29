# Changelog

All notable changes to Boot to Tray are documented in this file.

The format is based on [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
Release tags are the bare version number (`1.2.0`, no `v` prefix), as Obsidian requires.

[简体中文](CHANGELOG.zh-CN.md)

## [Unreleased]

## [1.3.1] - 2026-12-29

### Fixed

- Clicking the reset or clear button next to the hotkey no longer puts the hotkey box into recording mode. Until you clicked somewhere else, the hotkey that had just been reset did not work, and the next key combination you pressed was taken as the new hotkey.

### Changed

- Tested with Obsidian 1.16.2 (Electron 45).

## [1.3.0] - 2026-12-09

### Added

- **Reconnect Self-hosted LiveSync** (on by default, only shown when LiveSync is installed): when LiveSync's live sync could not reach its server at start-up and stays disconnected, it is restarted in the background, retrying after 1, 2, 4 and 8 minutes and then every 15 minutes while the server stays unreachable. The window is not shown, focused or restarted.

## [1.2.3] - 2026-12-08

### Changed

- Holding the hotkey down now keeps switching the window between the front and the tray, at most once every 0.15 s, instead of toggling only once. Every press acts at once (no more waiting to tell a held key from a new press). A combination just recorded in the settings doesn't toggle the window while its keys are still held.

## [1.2.2] - 2026-12-08

### Fixed

- The hotkey ignored a second press that came less than 0.7 s after the previous one, for example hiding and then showing the window while keeping Ctrl+Alt down. Holding the keys down is now told apart from pressing again by the keyboard's repeat pattern: every new press toggles, holding still toggles only once.

## [1.2.1] - 2026-12-08

### Fixed

- With several vaults using the plugin, opening a vault where "Start with Windows" was never switched on no longer deletes the startup entry another vault created. Each vault remembers on this PC whether it created the entry.

### Changed

- README: the Privacy & permissions section lists the one Electron IPC call (`is-quitting`) the community directory flags, and what it is for.

## [1.2.0] - 2026-12-08

### Added

- Interface in 11 languages, following Obsidian's language setting: English, 简体中文, 繁體中文, 日本語, 한국어, Deutsch, Français, Español, Português (Brasil), Русский, Italiano.
- `styles.css`: the settings layout moved out of inline styles. Copy it along with `main.js` and `manifest.json` when installing manually.
- README in English and Chinese, CHANGELOG, CONTRIBUTING, SECURITY and issue templates.
- Linting with Obsidian's official ESLint rules (`eslint-plugin-obsidianmd`).
- Release builds by GitHub Actions, with build provenance attestation.

### Changed

- The settings tab uses Obsidian's declarative settings, so its options show up in the settings search.

### Removed

- The commands "Hide to tray" and "Show window". They duplicated the global hotkey and the tray icon. Hotkeys you had bound to them in Settings → Hotkeys no longer do anything (and no longer clash with the global hotkey); remove them there.

## [1.1.1] - 2026-12-07

### Fixed

- Holding the hotkey down no longer makes the window flicker.
- Hiding the window hands keyboard focus back to the program you were using before.
- The settings window comes back in front after hiding and showing.
- Standard editing shortcuts (Ctrl+C, Ctrl+V, Ctrl+Z and the like) are refused as the hotkey.
- The reason a combination was refused is shown in the settings row.
- Closing a minimized window from the taskbar now sends it to the tray.

## [1.1.0] - 2026-12-07

### Added

- Global show/hide hotkey (default Ctrl+Alt+O, customizable), with a warning when the combination is used by another program or by an Obsidian hotkey.
- `obsidian://` links and note files of this vault bring the hidden window back.

### Changed

- The window is hidden earlier during a hidden start, so the flash is shorter.
- A startup entry disabled in Task Manager stays disabled.

### Fixed

- After closing to the tray, "Reload app without saving" and other reloads could quit Obsidian instead of reloading.
- After a cancelled Windows shutdown, X quit Obsidian instead of hiding it.
- If the tray icon can't be created, the window is shown instead of staying hidden.

## [1.0.0] - 2026-12-07

Initial release.

### Added

- Start with Windows.
- Start in the tray.
- Close to the tray.
- Tray icon with a menu.
- Starting Obsidian again brings the hidden window back instead of opening the vault picker.
- Pop-out windows and the settings window follow the main window.
- Commands "Hide to tray" and "Show window".
- English and Simplified Chinese interface.

[Unreleased]: https://github.com/mjcaywt/boot-to-tray/compare/1.3.1...HEAD
[1.3.1]: https://github.com/mjcaywt/boot-to-tray/compare/1.3.0...1.3.1
[1.3.0]: https://github.com/mjcaywt/boot-to-tray/compare/1.2.3...1.3.0
[1.2.3]: https://github.com/mjcaywt/boot-to-tray/compare/1.2.2...1.2.3
[1.2.2]: https://github.com/mjcaywt/boot-to-tray/compare/1.2.1...1.2.2
[1.2.1]: https://github.com/mjcaywt/boot-to-tray/compare/1.2.0...1.2.1
[1.2.0]: https://github.com/mjcaywt/boot-to-tray/compare/1.1.1...1.2.0
[1.1.1]: https://github.com/mjcaywt/boot-to-tray/compare/1.1.0...1.1.1
[1.1.0]: https://github.com/mjcaywt/boot-to-tray/compare/1.0.0...1.1.0
[1.0.0]: https://github.com/mjcaywt/boot-to-tray/releases/tag/1.0.0
