# 更新日志

Boot to Tray 每个版本值得一提的改动都记在这里。

格式参照 [Keep a Changelog 1.1.0](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。
版本标签就是版本号本身（如 `1.2.0`，前面不带 `v`），这是 Obsidian 的要求。

[English](CHANGELOG.md)

## [未发布]

## [1.3.1] - 2026-12-29

### 修复

- 点快捷键旁边的「恢复成 Ctrl + Alt + O」或「关掉呼出快捷键」按钮后，快捷键框不再自己进入「请按下组合键」的状态。以前在点别处之前，刚恢复的快捷键不起作用，接着按的组合键还会被当成新快捷键录进去。

### 变更

- 已在 Obsidian 1.16.2（Electron 45）上测试。

## [1.3.0] - 2026-12-09

### 新增

- **自动重连 Self-hosted LiveSync**（默认开，装了 LiveSync 才显示）：LiveSync 的实时同步在启动时连不上服务器、之后一直断着时，插件在后台把它重新接上；服务器还连不上就隔 1、2、4、8 分钟再试，之后每 15 分钟一次。不会显示、聚焦或重启窗口。

## [1.2.3] - 2026-12-08

### 变更

- 按住快捷键不放时，窗口会在前台和托盘之间来回切换（最快每 0.15 秒一次），不再只切换一次。每按一下都立即生效，不再为区分「按住」和「又按了一下」而等待。在设置里刚录好的组合键，录的时候还没松开的那几下不会触发切换。

## [1.2.2] - 2026-12-08

### 修复

- 两次按快捷键间隔不到 0.7 秒时，第二次会被忽略，比如按住 Ctrl+Alt 不松、先藏起再叫回窗口。现在按键盘自动连发的规律区分「按住不放」和「又按了一下」：每按一下都会切换，按住不放仍然只切换一次。

## [1.2.1] - 2026-12-08

### 修复

- 多个仓库都装了本插件时，打开一个从没开过「开机自动启动」的仓库，不会再删掉另一个仓库创建的启动项。每个仓库会在这台电脑上记住启动项是不是自己创建的。

### 变更

- README 的「隐私和权限」一节写明插件市场审核标出的那一处 Electron IPC 调用（`is-quitting`）是做什么用的。

## [1.2.0] - 2026-12-08

### 新增

- 界面支持 11 种语言，跟随 Obsidian 的语言设置：English、简体中文、繁體中文、日本語、한국어、Deutsch、Français、Español、Português (Brasil)、Русский、Italiano。
- 新增 `styles.css`，设置页的排版不再写在内联样式里。手动安装时记得和 `main.js`、`manifest.json` 一起复制。
- 中英文 README、更新日志、贡献指南、安全说明和 issue 模板。
- 用 Obsidian 官方的 ESLint 规则（`eslint-plugin-obsidianmd`）做代码检查。
- 发布包改由 GitHub Actions 构建，并附带构建来源证明（build provenance attestation）。

### 变更

- 设置页改用 Obsidian 的声明式设置，各选项可以在设置搜索里搜到。

### 移除

- 「隐藏到托盘」和「显示窗口」两个命令（英文界面叫 Hide to tray / Show window）。它们和全局快捷键、托盘图标的功能重复。以前在 设置 → 快捷键 里给它们绑定的快捷键现在按了没有反应（也不会再和全局快捷键冲突），可以到那里删掉。

## [1.1.1] - 2026-12-07

### 修复

- 按住快捷键不放时，窗口不再来回闪。
- 隐藏窗口后，键盘输入交还给之前在用的软件。
- 隐藏再显示后，设置窗口会回到最前面。
- 不允许把 Ctrl+C、Ctrl+V、Ctrl+Z 这类通用编辑快捷键设成呼出快捷键。
- 组合键被拒绝时，原因直接显示在设置项里。
- 在任务栏上关闭最小化的窗口，现在也会缩到托盘。

## [1.1.0] - 2026-12-07

### 新增

- 全局呼出快捷键（默认 Ctrl+Alt+O，可自定义）。组合键被别的软件或 Obsidian 的快捷键占用时会提醒。
- 窗口藏着时，打开这个仓库的 `obsidian://` 链接或笔记文件，会把窗口叫回来。

### 变更

- 开机后直接进托盘时，窗口更早被藏起来，闪的时间更短。
- 在任务管理器里禁用的启动项，插件不会再擅自启用。

### 修复

- 关到托盘之后，「重新加载 Obsidian（不保存当前编辑内容）」等重新加载操作可能会直接退出 Obsidian。
- Windows 关机被取消后，点 × 会退出 Obsidian 而不是缩到托盘。
- 托盘图标创建失败时，窗口会显示出来，不再一直藏着找不回来。

## [1.0.0] - 2026-12-07

首个版本。

### 新增

- 开机自动启动。
- 开机后直接进托盘。
- 点 × 关到托盘。
- 托盘图标和右键菜单。
- 窗口藏着时再次启动 Obsidian，会把原窗口叫回来，不再弹出仓库选择界面。
- 弹出窗口和设置窗口跟随主窗口一起隐藏、显示。
- 「隐藏到托盘」「显示窗口」两个命令。
- 英文和简体中文界面。

[未发布]: https://github.com/mjcaywt/boot-to-tray/compare/1.3.1...HEAD
[1.3.1]: https://github.com/mjcaywt/boot-to-tray/compare/1.3.0...1.3.1
[1.3.0]: https://github.com/mjcaywt/boot-to-tray/compare/1.2.3...1.3.0
[1.2.3]: https://github.com/mjcaywt/boot-to-tray/compare/1.2.2...1.2.3
[1.2.2]: https://github.com/mjcaywt/boot-to-tray/compare/1.2.1...1.2.2
[1.2.1]: https://github.com/mjcaywt/boot-to-tray/compare/1.2.0...1.2.1
[1.2.0]: https://github.com/mjcaywt/boot-to-tray/compare/1.1.1...1.2.0
[1.1.1]: https://github.com/mjcaywt/boot-to-tray/compare/1.1.0...1.1.1
[1.1.0]: https://github.com/mjcaywt/boot-to-tray/compare/1.0.0...1.1.0
[1.0.0]: https://github.com/mjcaywt/boot-to-tray/releases/tag/1.0.0
