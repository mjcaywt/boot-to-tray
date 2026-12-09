# Security policy

## Supported versions

Only the latest release receives fixes, security fixes included. Please update before reporting.

| Version | Supported |
| --- | --- |
| Latest release | Yes |
| Older releases | No |

## Reporting a vulnerability

Please don't report security problems in public issues.

Use GitHub's private vulnerability reporting: open the repository's **Security** tab and select **Report a vulnerability**, or go straight to <https://github.com/mjcaywt/boot-to-tray/security/advisories/new>.

Include:

- plugin version, Obsidian version and Windows version;
- what an attacker could do, and under which conditions;
- steps to reproduce or a proof of concept.

This is a single-maintainer project maintained in spare time, so replies are best effort. Confirmed problems are fixed in a new release, and the advisory is published afterwards with credit to you, unless you prefer not to be named.

Problems in Obsidian, Electron or other plugins are out of scope here; please report them to their maintainers.

## What the plugin can access

Like every Obsidian community plugin, Boot to Tray runs inside Obsidian with the same rights as Obsidian and your Windows user; it is not sandboxed. What it actually does is limited to the following (details in the README's [Privacy & permissions](README.md#privacy--permissions) section):

- No network requests, no telemetry. It does not read or write your notes.
- Shows, hides and focuses Obsidian's own windows, and adds a tray icon with a menu.
- Registers one global hotkey. Windows tells the plugin only when that exact combination is pressed; it does not see any other keys.
- Adds, checks and removes one startup entry, the value `Obsidian (Boot to Tray)` under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`. It points to Obsidian's own executable, optionally with `--boot-to-tray-hidden`.
- Reads Obsidian's hotkey list, the vault name and folder path, and (if installed) Self-hosted LiveSync's settings and connection state. With "Reconnect Self-hosted LiveSync" on, it calls LiveSync's own live-sync start when LiveSync stays disconnected; it does not change LiveSync's settings.
- Makes one synchronous Electron IPC call on Obsidian's own `is-quitting` channel, to let a real quit or an update restart through. This is the "Electron IPC" item on the community directory's review.
- Stores its settings in `data.json` in the plugin's folder inside your vault.

## Verifying a release

From 1.2.0 on, release files are built by GitHub Actions with a build provenance attestation. You can check that a downloaded `main.js` came from this repository's workflow with the [GitHub CLI](https://cli.github.com/):

```sh
gh attestation verify main.js --repo mjcaywt/boot-to-tray
```

Releases before 1.2.0 were built by hand and have no attestation.
