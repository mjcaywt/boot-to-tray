# Contributing to Boot to Tray

Thanks for helping. Bug reports, ideas, translations and pull requests are all welcome. Issues and pull requests can be written in English or Chinese (也欢迎用中文).

## Reporting bugs

1. Check the [FAQ](README.md#faq) and update to the [latest release](https://github.com/mjcaywt/boot-to-tray/releases/latest).
2. Open a [bug report](https://github.com/mjcaywt/boot-to-tray/issues/new?template=bug_report.yml). It asks for the plugin, Obsidian and Windows versions, other tray or sync plugins you use (such as Self-hosted LiveSync), steps to reproduce, and what you expected and got.
3. Include console output if there is any: in Obsidian press `Ctrl+Shift+I`, open **Console**, and copy the lines starting with `Boot to Tray`.

Security problems: please follow [SECURITY.md](SECURITY.md) instead of opening a public issue.

## Requesting features

Open a [feature request](https://github.com/mjcaywt/boot-to-tray/issues/new?template=feature_request.yml) and start with the problem you want solved, not only the solution. The plugin is meant to stay small: requests that fit its purpose (Obsidian living in the Windows tray) are the most likely to be accepted. macOS and Linux support is not planned unless someone contributes it.

## Development setup

You need [Node.js](https://nodejs.org/) 24 (the version CI uses) and Git. You can build on any system, but the plugin only does something on Windows, so test there.

```sh
git clone https://github.com/mjcaywt/boot-to-tray.git
cd boot-to-tray
npm ci
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Builds `main.js` and rebuilds it on every change (watch mode, inline source maps). |
| `npm run build` | Type-checks with `tsc`, then writes a minified production `main.js`. |
| `npm run lint` | Runs ESLint with [`eslint-plugin-obsidianmd`](https://github.com/obsidianmd/eslint-plugin), the same rules Obsidian's community directory scanner runs. |

### Project layout

| Path | Contents |
| --- | --- |
| `src/main.ts` | The plugin: hiding and showing windows, close handling, tray icon, startup entry, global hotkey, settings tab |
| `src/electron.ts` | Types for the few Electron APIs the plugin uses, and access to them through `@electron/remote` |
| `src/hotkey.ts` | Turning key presses into hotkeys, displaying them, checking for clashes and reserved shortcuts |
| `src/icon.ts` | Fallback tray icon |
| `src/i18n/` | `index.ts` picks the language; `locales/` holds one file per language |
| `styles.css` | Styles for the settings tab |
| `manifest.json`, `versions.json` | Plugin metadata and the minimum Obsidian version for each release |

## Testing on Windows

Use a separate test vault, not your real one.

1. Run `npm run build` (or keep `npm run dev` running).
2. Copy `main.js`, `manifest.json` and `styles.css` into `<test vault>/.obsidian/plugins/boot-to-tray/`.
3. Enable **Boot to Tray** under **Settings → Community plugins**. After each rebuild, copy `main.js` again and turn the plugin off and on (or restart Obsidian).

The developer console (`Ctrl+Shift+I` → **Console**) shows the plugin's errors; they start with `Boot to Tray`.

Try what your change touches. The full round:

- **Closing**: X, Alt+F4 and the taskbar's **Close window** (also on a minimized window) hide the window; **Quit Obsidian** in the tray menu quits.
- **Tray icon**: left-click shows and hides the window; every menu item works.
- **Hotkey**: from another program it brings Obsidian to the front; pressed again it hides Obsidian and typing goes to the previous program; holding it toggles once. While recording, `Ctrl+C`, a combination bound to an Obsidian command (the message names the command) and a combination another program holds are refused.
- **Startup**: with **Start with Windows** and **Start in the tray** on, sign out and back in: Obsidian starts hidden with its tray icon. Disable the entry in **Task Manager → Startup apps**: the status line says so and the plugin leaves it disabled; switching the setting off and on re-enables it.
- **Coming back**: while hidden, start Obsidian from the Start menu, open an `obsidian://` link and open a note file of the vault: the existing window comes back, no vault picker.
- **Pop-outs**: with the settings window open, hide and show: the settings window comes back in front.
- **Reload**: after closing to the tray, `Ctrl+R` / **Reload app without saving** reloads instead of quitting.
- **Shutdown**: restart Windows while Obsidian is hidden: nothing blocks it.
- **Disable**: turn the plugin off while the window is hidden: the window comes back and the hotkey is free again.

## Translations

The interface follows Obsidian's language. Strings live in `src/i18n/locales/`, one file per language; `en.ts` is the source.

To fix a translation, edit the value in that language's file.

To add a language:

1. Copy `src/i18n/locales/en.ts` to `src/i18n/locales/<code>.ts`. `<code>` is Obsidian's language code, the same as the file names in [obsidianmd/obsidian-translations](https://github.com/obsidianmd/obsidian-translations/tree/master/translations) (for example `de`, `ja`, `zh-TW`, `pt-BR`).
2. Turn it into a typed export, the way `zh.ts` does:

   ```ts
   import type { Strings } from "./en";

   /** Deutsch */
   export const de: Strings = {
   	trayShow: "Obsidian anzeigen",
   	// ...every other key
   };
   ```

3. Translate every value. Keep the keys unchanged.
   - Keep the placeholders `{acc}` (a key combination) and `{command}` (an Obsidian command name) exactly as they are.
   - Leave key names such as `Ctrl`, `Alt`, `Win` and `Ctrl + Alt + O` as they are, so they match what the hotkey box shows.
   - For anything that appears in Obsidian's own interface (Settings, Hotkeys, Community plugins, vault, …), use the wording from your language's file in [obsidian-translations](https://github.com/obsidianmd/obsidian-translations/tree/master/translations), so the text matches what people see in Obsidian. Likewise, name Windows features (Task Manager, Startup apps) the way Windows does in your language.
4. Register it in `LOCALES` in `src/i18n/index.ts`. Codes with a hyphen need quotes:

   ```ts
   import { de } from "./locales/de";
   import { ptBR } from "./locales/pt-BR";

   const LOCALES: Record<string, Strings> = {
   	en,
   	de,
   	"pt-BR": ptBR,
   	// ...
   };
   ```

   A code that isn't listed falls back to its base language (`de-AT` → `de`), then to English.
5. Run `npm run build`. TypeScript fails if a key is missing or misspelled.
6. Check it in Obsidian: choose the language under **Settings → General → Language**, restart Obsidian, and look at the settings tab, the tray menu and a refusal message (for example, try `Ctrl+C` as the hotkey).
7. Add the language to the **Languages** list in [README.md](README.md#languages) and [README.zh-CN.md](README.zh-CN.md#界面语言).

When code adds a new string, add the key to `en.ts` and to every other locale. Use the English text where you can't translate it, and say so in the pull request.

## Pull requests

- One topic per pull request. For larger changes, open an issue first so we can agree on the approach.
- Follow the existing code style (tabs, the patterns already used in `src/`). Don't add a dependency for a few lines of code.
- `npm run lint` and `npm run build` must pass. CI runs both on every pull request.
- Test on Windows and describe what you tested.
- For user-visible changes, add a line under `[Unreleased]` in [CHANGELOG.md](CHANGELOG.md) (and in [CHANGELOG.zh-CN.md](CHANGELOG.zh-CN.md) if you can; otherwise the maintainer will). Update both READMEs if behavior or settings change.
- Don't commit `main.js`; release builds are made by GitHub Actions.

By contributing, you agree that your contribution is licensed under the [MIT License](LICENSE).

## Release process

For maintainers.

1. In both changelogs, move the `[Unreleased]` entries under a new `## [x.y.z] - YYYY-MM-DD` heading and update the link references at the bottom.
2. If the minimum Obsidian version changes, update `minAppVersion` in `manifest.json` first.
3. Run `npm version x.y.z`. It updates `package.json`, `manifest.json` and `versions.json`, commits, and creates the tag. The tag must be exactly `x.y.z`, without a `v` prefix: Obsidian looks up the release whose tag matches the version in `manifest.json`.
4. Push the commit and the tag: `git push --follow-tags`.
5. The release workflow in GitHub Actions builds `main.js`, checks it against the community directory rules, attests the build provenance of the release files and creates a draft release with `main.js`, `manifest.json` and `styles.css`.
6. Review the draft, paste the changelog section as release notes, and publish it. Obsidian and BRAT only see published releases.
