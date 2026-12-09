# Boot to Tray

开机自动启动并直接进托盘，点 × 时缩到托盘而不是退出，随时用全局快捷键叫出窗口。

[![GitHub release](https://img.shields.io/github/v/release/mjcaywt/boot-to-tray?sort=semver)](https://github.com/mjcaywt/boot-to-tray/releases/latest)
[![License: MIT](https://img.shields.io/github/license/mjcaywt/boot-to-tray)](LICENSE)
[![Downloads](https://img.shields.io/github/downloads/mjcaywt/boot-to-tray/total)](https://github.com/mjcaywt/boot-to-tray/releases)
[![Obsidian: desktop, Windows only](https://img.shields.io/badge/Obsidian-desktop%2C%20Windows%20only-7C3AED?logo=obsidian&logoColor=white)](https://obsidian.md)

[English](README.md) | 简体中文

这是 Windows 版 [Obsidian](https://obsidian.md) 的插件，让 Obsidian 待在任务栏右下角的通知区域（托盘）里一直运行。窗口不碍事，同步之类的后台工作也不会停。

## 功能

- **开机自动启动**：给当前 Windows 用户加一个启动项，登录 Windows 时自动打开 Obsidian。
- **开机后直接进托盘**：开机自动打开的那一次，插件一加载就把窗口藏起来。自己手动打开 Obsidian 时照常显示窗口。
- **点 × 关到托盘**：点右上角 ×、按 Alt+F4、或者在任务栏上选「关闭窗口」，窗口都只是藏进托盘，Obsidian 不退出，同步等后台工作照常进行。Windows 重启、关机不会被拦住。
- **呼出快捷键**：一个全局组合键（默认 `Ctrl + Alt + O`），在任何软件里按一下把 Obsidian 叫到最前面，再按一下藏回去。
- **托盘图标**：左键显示或隐藏窗口，右键弹出菜单。
- **不会再开一个窗口**：窗口藏着的时候，再次启动 Obsidian、点这个仓库的 `obsidian://` 链接、或者双击这个仓库里的笔记文件，都会把原来的窗口叫出来，不会弹出仓库选择界面。
- **弹出窗口一起走**：设置窗口和弹出的标签页窗口跟主窗口一起隐藏、一起出现。
- **关掉插件也安全**：停用插件时，藏着的窗口会自动显示出来，快捷键也会释放。
- **Self-hosted LiveSync 自动重连**：LiveSync 启动时连不上服务器（比如开机登录时网络还没准备好）、之后一直断着的话，插件会在后台把它的实时同步重新接上，不动窗口。
- **支持 11 种界面语言**，跟随 Obsidian 的语言设置。

## 截图

![Boot to Tray 设置页（英文界面），包括 Start with Windows、Start in the tray、Close to the tray 三个开关和 Show/hide hotkey 快捷键框](docs/images/settings.png)

![Obsidian 托盘图标的右键菜单：Show Obsidian、Hide to tray、Quit Obsidian](docs/images/tray-menu.png)

## 安装

### 从 Obsidian 第三方插件市场安装

插件通过 Obsidian 官方审核、上架之后才能用这种方式。

1. 打开 **设置 → 第三方插件**，如果还开着安全模式，先把它关掉。
2. 点 **浏览**，搜索 **Boot to Tray**，点 **安装**，再点 **启用**。

### 手动安装

1. 从 [最新版本](https://github.com/mjcaywt/boot-to-tray/releases/latest) 下载 `main.js`、`manifest.json` 和 `styles.css` 三个文件。
2. 放进 `<你的仓库>/.obsidian/plugins/boot-to-tray/` 文件夹（没有就新建一个）。
3. 在 **设置 → 第三方插件** 里点「已安装插件」旁边的重新加载按钮（或者重启 Obsidian），然后启用 **Boot to Tray**。

以后更新时，把这三个文件替换掉再重新加载就行。

### 用 BRAT 安装

1. 安装并启用 [BRAT](https://github.com/TfTHacker/obsidian42-brat) 插件。
2. 在 BRAT 的设置里点 **Add beta plugin**，填入 `mjcaywt/boot-to-tray`。
3. 到 **设置 → 第三方插件** 里启用 **Boot to Tray**。

装好后打开 **设置 → Boot to Tray** 看一下。「点 × 关到托盘」和呼出快捷键装好就能用；「开机自动启动」默认是关的，需要自己打开。

## 设置项

| 设置 | 默认 | 作用 |
| --- | --- | --- |
| 开机自动启动 | 关 | 给当前用户加一个名为 `Obsidian (Boot to Tray)` 的启动项（位置：`HKCU\Software\Microsoft\Windows\CurrentVersion\Run`）。开关下面有一行状态，告诉你下次登录时 Windows 会不会真的运行它。如果你在 **任务管理器 →「启动应用」**（Windows 10 里叫「启动」）里禁用了这个启动项，插件不会擅自改回来；想重新启用，把这个开关关掉再打开即可。 |
| 开机后直接进托盘 | 开 | Obsidian 由这个启动项打开时，插件一加载就把窗口藏起来。在那之前窗口可能会闪大约半秒（见 [常见问题](#开机时窗口闪了一下)）。自己手动打开 Obsidian 时照常显示。只有「开机自动启动」打开时才起作用。 |
| 点 × 关到托盘 | 开 | 点 ×、按 Alt+F4、在任务栏上选「关闭窗口」（窗口最小化时也一样），窗口都只是藏进托盘。要真正退出，用托盘菜单里的「退出 Obsidian」。关掉这个开关后，关闭窗口就和平常一样会退出 Obsidian。 |
| 呼出快捷键 | `Ctrl + Alt + O` | 一个全局组合键，详见 [下文](#呼出快捷键)。旁边的箭头按钮恢复默认值，× 按钮关掉快捷键。 |
| 自动重连 Self-hosted LiveSync | 开 | 装了 Self-hosted LiveSync 才会显示。它一直断着时把它的实时同步重新接上，详见 [下文](#self-hosted-livesync-用户请注意)。 |

设置按仓库分别保存在 `<仓库>/.obsidian/plugins/boot-to-tray/data.json` 里。如果你在多台电脑之间同步了 `.obsidian` 文件夹，这些设置也会跟着同步，包括「开机自动启动」：这个仓库下次在哪台电脑上打开，就会在哪台电脑上加启动项。

## 呼出快捷键

- 在任何软件里按一下，就把 Obsidian 叫到最前面，藏在托盘里时也一样。Obsidian 已经在最前面时再按一下，窗口藏回托盘，键盘输入交还给你刚才在用的软件。
- 每按一下都会切换，最快每 0.15 秒切换一次。按住不放会按这个节奏在前台和托盘之间来回切换（要先过 Windows 的按键重复延迟，默认约半秒），不用松手就能把窗口叫回来。
- 想换一个组合键：在设置里点一下快捷键框，然后直接按新的组合键。必须带 Ctrl、Alt 或 Win；F1–F24 可以单独用。按 Esc 取消。
- 设置项下面会显示当前的组合键，以及它有没有生效。

遇到下面几种情况，插件不会启用这个组合键，并且会说明原因：

- **已经被别的软件注册了。** 录入时就能发现；Obsidian 启动时也会再检查一次（窗口藏着时用 Windows 通知提醒，否则在 Obsidian 里弹提示）。
- **和 Obsidian 自己的某个快捷键重复。** 提示里会写出是哪个命令。换一个组合键，或者到 **设置 → 快捷键** 里把那个命令的快捷键改掉。
- **是通用的编辑快捷键**：`Ctrl+C`、`Ctrl+X`、`Ctrl+V`、`Ctrl+Shift+V`、`Ctrl+Z`、`Ctrl+Shift+Z`、`Ctrl+Y`、`Ctrl+A`、`Ctrl+Insert`、`Ctrl+Backspace`、`Ctrl+Delete`，以及 Ctrl 或 Ctrl+Shift 加方向键、Home、End。这些一旦设成全局快捷键，在所有软件里都会失灵。

做不到的地方：

- 有些程序通过底层键盘钩子抢按键（部分游戏、部分输入法），插件检测不到这种冲突。如果某个程序运行时快捷键不灵了，换一个组合键试试。
- 同时开着两个都装了本插件的仓库，而且用的是同一个组合键时，后打开的那个仓库说了算。
- Obsidian 没在运行时，快捷键自然也用不了。

## 托盘图标

图标就是 Obsidian 自己的图标，鼠标悬停显示 `Obsidian - <仓库名>`。

- **左键**：显示窗口；窗口正显示着就把它藏起来。
- **右键**：「显示 Obsidian」「隐藏到托盘」「退出 Obsidian」。「退出 Obsidian」会退出整个程序，其他打开的仓库也会一起关掉。

Windows 可能会把新出现的图标收进任务栏上的 **^** 小箭头里。把它拖到任务栏上，就能一直看到。

## Self-hosted LiveSync 用户请注意

[Self-hosted LiveSync](https://github.com/vrtmrz/obsidian-livesync) 在 Obsidian 窗口隐藏时会暂停同步，除非在它的同步设置里打开 **Keep replication active in the background**。这个选项只在电脑版上有，默认是关的。每台让 Obsidian 待在托盘里的电脑都要打开它，否则窗口藏着时这个仓库不会同步。

如果插件能读到这个选项、而它是关着的，Boot to Tray 的设置页会显示一条警告。不过这个检查依赖 LiveSync 的内部实现，最好还是自己去确认一下。

LiveSync 的实时同步在启动那一刻连不上服务器时（开机登录时网络、Wi-Fi 或 VPN 还没准备好，或者服务器当时没开），会一直断着，只有等 Windows 报告「网络恢复了」才会再试；电脑一直在线的话，这个时刻永远不会来。打开 **自动重连 Self-hosted LiveSync** 后，Boot to Tray 每 30 秒看一次 LiveSync 的连接状态，连续两次都是断开的，就请 LiveSync 重新启动实时同步（和 LiveSync 自己恢复同步时调用的是同一个接口）。服务器还是连不上的话，隔 1、2、4、8 分钟再试，之后每 15 分钟试一次，直到连上为止。LiveSync 不是 LiveSync 模式、被暂停了、或者因为窗口藏着而上面那个后台选项又没开（它是故意停的）时，什么都不做。整个过程不会显示、聚焦或重启窗口。这个功能同样依赖 LiveSync 的内部实现（用 LiveSync 1.0.54 测过）；遇到实现不一样的 LiveSync 版本，它就什么也不做。

## 隐私与权限

- 不联网，不收集任何使用数据。
- 不读也不写你的笔记。
- 设置只保存在仓库里本插件的 `data.json` 中。

插件通过 Electron 接口（借助 `@electron/remote`，Obsidian 插件都是这样调用桌面功能的）操作系统层面的东西，只用到下面这些：

| 用到的接口 | 用途 |
| --- | --- |
| 窗口的显示、隐藏、聚焦（`BrowserWindow`） | 隐藏和显示主窗口、设置窗口和弹出窗口 |
| `Tray`、`Menu` | 托盘图标和右键菜单 |
| `globalShortcut` | 只注册它自己的那一个呼出快捷键 |
| `app.setLoginItemSettings` / `app.getLoginItemSettings` | 只添加、删除、检查它自己的那个启动项 |
| 程序事件（再次启动、新建窗口） | Obsidian 被再次打开、或者打开这个仓库的链接或笔记时，把藏着的窗口叫回来 |
| Obsidian 的快捷键列表 | 检查是否和 Obsidian 的快捷键冲突 |
| 仓库名和仓库所在文件夹路径 | 托盘图标的悬停文字；判断 `obsidian://` 链接或笔记文件是不是属于这个仓库 |
| Self-hosted LiveSync 的后台同步选项（只读，装了才读） | 设置页里的那条警告 |
| Self-hosted LiveSync 的设置、连接状态和「启动实时同步」接口（装了它、且「自动重连」开着时才用） | 它一直断着时把实时同步重新接上 |
| 一次同步的 Electron IPC 调用 `is-quitting`（Obsidian 自己的通道；插件市场的审核会把它列为「Electron IPC」） | 问 Obsidian 是不是正在退出或为更新而重启，保证「点 × 关到托盘」不会挡住真正的退出 |

## 兼容性

- Obsidian 电脑版 1.13.0 及以上，手机版用不了。
- Windows 10 和 11。在 Windows 10 + Obsidian 1.15.1 上测试过。
- 在 macOS 和 Linux 上插件什么也不做，设置页里会提示只支持 Windows。
- 其他同样会加托盘图标、或者改变关闭窗口行为的插件可能会互相干扰。遇到奇怪的问题，先把它们停用试试。

## 界面语言

界面语言跟随 Obsidian 的设置（**设置 → 关于 → 语言**）：

English、简体中文、繁體中文、日本語、한국어、Deutsch、Français、Español、Português (Brasil)、Русский、Italiano。

其他语言显示英文。欢迎修正翻译或者加新语言，做法见 [CONTRIBUTING.md](CONTRIBUTING.md#translations)（英文）。

## 常见问题

### 开机时窗口闪了一下

正常现象。Obsidian 会先把窗口创建并显示出来，然后才加载插件，所以插件只能在自己运行起来之后再把窗口藏掉，中间大约 0.4–0.5 秒。这一点插件没办法避免。

### 按快捷键没反应

打开 **设置 → Boot to Tray**，看「呼出快捷键」下面那行字：

- 如果是一条警告，说明这个组合键被别的软件或 Obsidian 的快捷键占了，换一个就好。
- 如果显示已生效但按了没反应，可能是某个用底层键盘钩子的程序（游戏、输入法）先把按键截走了，换个组合键试试。
- Obsidian 没在运行时快捷键不起作用。

### Windows 提示「Obsidian 正在阻止关机」

不应该出现。Windows 重启、关机或注销时，插件会放行所有关闭操作。如果你遇到了，请 [提交 bug](https://github.com/mjcaywt/boot-to-tray/issues/new/choose)。

### 「隐藏到托盘」和「显示窗口」两个命令不见了

这两个命令在 1.2.0 里删掉了，全局快捷键和托盘图标能做同样的事。以前给它们绑定的快捷键现在按了不会有任何反应，可以到 **设置 → 快捷键** 里删掉。

### 我有好几个仓库

- 每个启用了本插件的仓库都有自己的设置和自己的托盘图标，鼠标悬停能看到仓库名。
- 几个仓库用同一个组合键时，后打开的那个说了算。想每个仓库各用一个，就给它们设不同的组合键。
- 所有仓库共用同一个启动项。它启动 Obsidian 的方式和开始菜单里的快捷方式一样，所以 Obsidian 会照常打开它平时打开的仓库。只有在这台电脑上打开过「开机自动启动」的那个仓库管理这个启动项：从没打开过这个开关的仓库不会动它；在任何一个仓库里把它关掉，启动项都会删除。

### 支持 macOS 或 Linux 吗？

不支持。macOS 对没有窗口的程序本来就有程序坞和菜单栏那一套。除非有人贡献代码，否则暂不打算支持其他系统。

## 卸载

1. 先关掉 **开机自动启动**（每个打开过它的仓库都要关）。
2. 再到 **设置 → 第三方插件** 里停用并卸载插件。

如果跳过第 1 步，启动项会留在系统里，每次登录 Windows 都会打开 Obsidian，而且窗口是显示出来的。要清理残留的启动项，可以在 **任务管理器 →「启动应用」** 里禁用它，或者在注册表 `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` 下删掉 `Obsidian (Boot to Tray)` 这一项。

窗口藏着时停用插件，窗口会自动显示出来，快捷键也会释放。

## 参与贡献

欢迎提 bug、提建议、帮忙翻译或者提交 PR，详见 [CONTRIBUTING.md](CONTRIBUTING.md)（英文）。安全问题请看 [SECURITY.md](SECURITY.md)。提 issue 时用中文也可以。

## 更新日志

见 [CHANGELOG.zh-CN.md](CHANGELOG.zh-CN.md)。

## 许可证

[MIT](LICENSE) © mjcaywt
