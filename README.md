# opencode-chinese-thinking

[![GitHub Release](https://img.shields.io/github/v/release/yinwenhao1995/opencode-chinese-thinking)](https://github.com/yinwenhao1995/opencode-chinese-thinking/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![OpenCode V2](https://img.shields.io/badge/OpenCode-V2%20Desktop-111111)](https://opencode.ai)

让 **DeepSeek、Qwen、Kimi、GLM** 等国产模型在 OpenCode 中**思考时默认使用中文**，
同时在中文思考过程中允许技术术语、专有名词、代码标识符保留原文，不必强行翻译。

> 插件只约束模型的**内部推理语言**，最终回答仍以用户的要求和提问语言为准。

---

## 目录

- [功能特性](#功能特性)
- [让 AI 帮你安装](#让-ai-帮你安装)
- [安装](#安装)
- [桌面端授权与开关](#桌面端授权与开关)
- [配置项](#配置项)
- [默认约束文案](#默认约束文案)
- [工作原理](#工作原理)
- [兼容性](#兼容性)
- [验证](#验证)
- [更新日志](#更新日志)
- [引用](#引用)
- [参考与致谢](#参考与致谢)
- [许可证](#许可证)

---

## 功能特性

- **仅针对国产模型生效**：按 `model.id` 匹配 `deepseek`、`qwen`、`kimi`、`moonshot`、`glm`、`zhipu`、`minimax`、`ernie`、`hunyuan`、`doubao`、`spark`、`step-`、`longcat`、`mimo`、`internlm`、`yi-`、`ling-` 等关键词（不区分大小写）。
- **中文思考 + 术语保留**：内部推理默认使用中文；专业术语、专有名词、代码标识符、API 名称、产品名或没有公认中文译名的词可保留原文（如 `token`、`embedding`、`commit`、`DeepSeek`、`API`）。
- **不污染最终回答**：不修改用户输入，也不修改模型输出，只向 system prompt 追加一条语言约束；回答语言仍跟随用户的提问。
- **覆盖 `context` 与 `compaction`**：普通对话请求与上下文压缩请求都会注入约束；同一请求内按固定标记去重，不会重复堆叠。
- **桌面端可开关**：在 **设置 → 扩展 → 插件 → 中文思考约束** 中提供“启用中文思考约束”开关与连接状态，切换后立即生效，无需重启。
- **开关持久化**：开关状态保存在服务端插件 storage 中，重启后保持。
- **可自定义**：可配置默认开关状态、匹配的模型关键词列表、约束提示词正文。
- **本地优先**：不联网、不存储用户数据、不修改任何会话文件。

## 让 AI 帮你安装

把下面整段内容直接复制给 AI 即可（纯文本版本见 [`AI_INSTALL.md`](AI_INSTALL.md)）。AI 会完成安装、校验，并提示你到桌面端授权和打开开关：

~~~text
请帮我在本机安装并启用 OpenCode V2 插件「opencode-chinese-thinking」（中文思考约束）。请按下面步骤实际操作并逐步核对结果，不要只给建议。

## 目标
- 安装插件，使 DeepSeek、Qwen、Kimi、GLM 等国产模型在 OpenCode 中思考时默认使用中文，术语可保留原文。
- 仓库：https://github.com/yinwenhao1995/opencode-chinese-thinking
- 推荐版本：v0.2.1（如 Releases 页面有更新版本，可使用最新版本）

## 步骤
1. 确认环境：找到可用的 OpenCode V2 CLI（命令 `opencode`；Windows 若不在 PATH 中，可在 `%APPDATA%\rune-opencode.stable\cli\`、`%LOCALAPPDATA%\Programs\ai.opencode.desktop\` 或正在运行的 `opencode-cli` 进程路径中查找），执行 `opencode --version` 与 `opencode plugin list`，确认版本与已有插件。
2. 优先使用 CLI 安装（需要访问 GitHub；网络失败时使用用户已有的代理配置，不要自行关闭或绕过代理）：
   `opencode plugin add github:yinwenhao1995/opencode-chinese-thinking#v0.2.1`
   如果该命令不支持 Git 安装或安装失败，改用第 3 步手动安装。
3. 手动安装（备用）：
   - 从 https://github.com/yinwenhao1995/opencode-chinese-thinking/releases/latest 下载 `chinese-thinking-<版本>.tgz`（或 `.zip`）以及 `SHA256SUMS.txt`。
   - 校验 SHA-256，必须与 `SHA256SUMS.txt` 一致后再继续。
   - 解压到 OpenCode 全局插件目录，文件夹名必须是 `chinese-thinking`：
     - Windows：`%USERPROFILE%\.config\opencode\plugins\chinese-thinking`
     - macOS / Linux：`~/.config/opencode/plugins/chinese-thinking`
     `.tgz` 可用 `tar -xzf <文件> --strip-components=1 -C <目标目录>` 解压；`.zip` 解压后确认目录内有 `package.json`、`gui/plugin.toml`、`gui/init.js`、`src/index.ts`、`src/rpc.ts`。
   - 如果目标目录已存在：先备份，不要直接覆盖；如果已有同名插件配置，先告诉用户。
   - 全局插件目录通常会被自动发现；只有未被发现时，才在 `~/.config/opencode/opencode.jsonc` 的 `plugins` 数组里显式加入该目录的绝对路径条目（修改前备份配置文件，保留其它插件与配置不变）。
4. 验证服务端加载：
   - 运行 `opencode plugin list`，确认输出包含 `chinese-thinking`。
   - 检查 OpenCode 日志中无该插件相关 WARN/ERROR（Windows 日志：`%USERPROFILE%\.local\share\opencode\log\opencode.log`；其它平台在对应日志目录）。
   - 如 CLI 支持 `opencode reload`，执行一次重载。
5. 桌面端授权与开启（需要用户操作或确认）：
   - 告诉用户打开 OpenCode Desktop → 设置 → 扩展 → 插件，授权本插件的 `server-rpc` 权限（首次加载或更新时会出现）。
   - 再打开 设置 → 扩展 → 插件 → 中文思考约束，确认“启用中文思考约束”开关为开启；状态显示“已开启”。
   - 注意：插件列表里的总开关只控制桌面界面，真正控制约束的是“中文思考约束”设置页里的开关。
6. 最后报告：安装方式（CLI 或手动）、当前版本、`opencode plugin list` 的结果、是否需要用户手动授权或打开开关，以及任何未验证项或报错原文。

## 约束
- 不要删除或重置用户已有插件与配置；修改配置文件前先备份。
- 不要读取、打印或上传用户的 token、密钥或隐私数据。
- 不要向仓库之外发送用户数据；本插件仅需 `server-rpc` 权限，不联网。
- 没有实际运行验证前不要声称安装成功。
~~~

## 安装

### 方式一：OpenCode CLI 安装（推荐）

```powershell
opencode plugin add github:yinwenhao1995/opencode-chinese-thinking#v0.2.1
```

或者跟随仓库主分支的最新提交：

```powershell
opencode plugin add github:yinwenhao1995/opencode-chinese-thinking
```

卸载：

```powershell
opencode plugin remove github:yinwenhao1995/opencode-chinese-thinking#v0.2.1
# 或
opencode plugin remove github:yinwenhao1995/opencode-chinese-thinking
```

> 建议使用 `#v0.2.1` 这样的版本标签固定版本；`opencode plugin check` / `opencode plugin update` 可以检查更新。

### 方式二：下载 Release 发行包手动安装

前往 [GitHub Releases](https://github.com/yinwenhao1995/opencode-chinese-thinking/releases/latest) 下载对应版本，例如 `v0.2.1`：

| 文件 | 说明 |
| --- | --- |
| `chinese-thinking-0.2.1.tgz` | npm 打包格式，适合 `tar` 解压安装 |
| `chinese-thinking-0.2.1.zip` | 通用压缩包，内含 `chinese-thinking/` 目录 |
| `SHA256SUMS.txt` | 发行包 SHA-256 校验值 |

**Windows（PowerShell）解压 zip：**

```powershell
Expand-Archive .\chinese-thinking-0.2.1.zip -DestinationPath "$env:USERPROFILE\.config\opencode\plugins"
```

**macOS / Linux 解压 tgz：**

```bash
mkdir -p ~/.config/opencode/plugins/chinese-thinking
tar -xzf chinese-thinking-0.2.1.tgz --strip-components=1 -C ~/.config/opencode/plugins/chinese-thinking
```

**校验（可选）：**

```powershell
Get-FileHash .\chinese-thinking-0.2.1.zip -Algorithm SHA256
Get-Content .\SHA256SUMS.txt
```

```bash
sha256sum -c SHA256SUMS.txt
```

安装完成后重启 OpenCode Desktop（或等待自动加载插件）。

### 方式三：本地源码开发

```bash
git clone https://github.com/yinwenhao1995/opencode-chinese-thinking.git
```

将仓库文件夹放到 `~/.config/opencode/plugins/chinese-thinking`（全局插件目录会被自动发现），
或在全局 `~/.config/opencode/opencode.jsonc` 的 `plugins` 数组里加入显式路径：

```jsonc
{
  "plugins": [
    {
      "package": "C:\\Users\\你的用户名\\.config\\opencode\\plugins\\chinese-thinking",
      "options": {
        "enabled": true
      }
    }
  ]
}
```

> 本地文件夹名称需要与 `package.json` 的 `name` 一致（`chinese-thinking`），否则桌面端无法正确解析 `./gui-experimental` 导出。

## 桌面端授权与开关

1. 首次加载或更新本插件时，OpenCode Desktop 会在 **设置 → 扩展 → 插件** 中请求授权。本插件只声明一个能力：`server-rpc`（用于桌面端调用服务端 RPC 读取/修改开关状态）。
2. 授权后，打开 **设置 → 扩展 → 插件 → 中文思考约束**，可以看到：
   - **启用中文思考约束** 开关：控制是否向国产模型注入约束；关闭后 hook 直接跳过，立即生效。
   - **状态**：`已开启` / `已关闭` / `服务端插件未连接`。
   - 若 RPC 失败，会显示具体错误信息。
3. 也可以打开命令面板 / 全局搜索，搜索“启用中文思考约束”快速跳转到该设置项。

> **注意**：插件列表里的**插件总开关**由 OpenCode Desktop 宿主控制，只开关本插件的桌面界面（GUI 部分），不会停用服务端的中文思考约束。真正控制约束的是“中文思考约束”设置页里的开关。若要彻底停用服务端插件，请使用 `opencode plugin remove ...`，或在 `plugins` 配置中排除/删除本插件。

## 配置项

如果在 `opencode.jsonc` 中显式配置本插件，可以使用以下 `options`：

| 选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `enabled` | `boolean` | `true` | 首次运行时的默认开关状态；在设置页拨动后会以保存的状态为准 |
| `models` | `string[]` | 内置国产模型关键词列表 | 按 `model.id` 不区分大小写子串匹配；自定义后**完全替换**默认列表 |
| `prompt` | `string` | 内置约束文案 | 自定义约束正文，插件会自动加上 `chinese-thinking` 标记用于去重 |

完整示例：

```jsonc
{
  "plugins": [
    {
      "package": "C:\\Users\\yinwe\\.config\\opencode\\plugins\\chinese-thinking",
      "options": {
        "enabled": true,
        "models": ["deepseek", "qwen", "kimi", "glm", "minimax"],
        "prompt": "进行内部推理（thinking / reasoning）时默认使用中文思考；技术术语可以保留原文。"
      }
    }
  ]
}
```

## 默认约束文案

> 思考语言约束（chinese-thinking）：进行内部推理（thinking / reasoning）时，默认使用中文思考，不要整段切换成英文。中文思考时，专业术语、专有名词、代码标识符、API 名称、产品名或没有公认中文译名的词可以保留原文（如 token、embedding、commit、DeepSeek、API），不必强行翻译。最终回答的语言仍以用户的要求和提问语言为准。

## 工作原理

```text
插件包（OpenCode V2）
├── src/index.ts        服务端入口：注册 context / compaction hook 与 RPC
├── src/rpc.ts          RPC 定义：chinese-thinking.get / chinese-thinking.setEnabled
└── gui/
    ├── plugin.toml     GUI 插件清单（contract 1.22，capabilities = ["server-rpc"]）
    └── init.js         桌面端设置页：开关 + 状态展示 + RPC 调用
```

- **服务端**：`ctx.session.hook("context", apply)` 与 `ctx.session.hook("compaction", apply)`；当 `enabled` 为真且 `event.model.id` 命中 `models` 列表时，向 `event.system` 追加一条文本约束；`event.system` 中已存在 `chinese-thinking` 标记时跳过。
- **状态存储**：使用 `ctx.storage.get("enabled")` / `ctx.storage.set("enabled", ...)`；首次启动回落到 `options.enabled`（默认 `true`）。
- **桌面端**：`ctx.AddSettingsPage` 注册设置页，`ui.switch` 通过 `view.Handler` 触发 `setEnabled`，调用 `Server.RpcAsync("chinese-thinking", "setEnabled", { enabled })`，收到响应后同步 UI 状态。
- **权限**：桌面端只有 `capabilities = ["server-rpc"]` 一项权限，不请求网络、进程、文件、剪贴板等权限。

## 兼容性

- 目标宿主：**OpenCode V2 / OpenCode Desktop**（服务端插件 API `@opencode/plugin` `^2.6.0`，GUI contract `1.22`）。
- 已在 OpenCode Desktop `2.6.7`（Windows）上验证 `opencode plugin list` 加载与 GUI 清单解析。
- GUI 插件 API 目前是实验性接口；如未来宿主 API 调整，本插件可能需要同步更新。
- 模型是否严格遵循中文思考约束取决于具体模型、推理档位与提示词策略；插件只负责注入约束文本。

## 验证

```powershell
opencode plugin list          # 应看到 chinese-thinking 插件
opencode plugin check         # 检查已安装插件是否有更新
node --check gui/init.js      # GUI 脚本语法检查（源码目录内执行）
```

服务端日志（Windows：`%USERPROFILE%\.local\share\opencode\log\opencode.log`）中应能看到 `loading plugin`，且无本插件相关 WARN/ERROR。

## 更新日志

见 [CHANGELOG.md](CHANGELOG.md)。

## 引用

本仓库附有 [`CITATION.cff`](CITATION.cff)，GitHub 会直接识别为软件引用信息。如果在研究、开发或文档中引用本插件，可以使用以下 BibTeX：

```bibtex
@software{yinwenhao2026chinesethinking,
  title        = {opencode-chinese-thinking: OpenCode 国产模型中文思考约束插件},
  author       = {yinwenhao1995},
  year         = {2026},
  version      = {0.2.1},
  date         = {2026-12-31},
  license      = {MIT},
  url          = {https://github.com/yinwenhao1995/opencode-chinese-thinking},
  note         = {OpenCode V2 plugin: make DeepSeek, Qwen, Kimi, GLM and other Chinese models think in Chinese by default while keeping technical terms as-is}
}
```

引用本插件的设计思路时，也请一并引用下面的参考来源。

## 参考与致谢

本项目的实现基于并参考了以下文档与项目，感谢原作者与社区的公开分享：

1. **OpenCode 官方文档**
   - Plugins: <https://opencode.ai/docs/plugins/>
   - Plugin GUI（`gui-experimental`、`AddSettingsPage`、`ui.switch`、capabilities）: <https://opencode.ai/docs/build/plugins/gui>
   - Plugin RPC（`Rpc.define`、`ctx.rpc.register`、`Server.RpcAsync`）: <https://opencode.ai/docs/build/plugins/rpc>
   - Plugin Server（hook 生命周期、`context.system`、`event.model`）: <https://opencode.ai/docs/build/plugins/server>
2. **opencode-reasoning-translate**（XH-Jie666）：参考了其本地插件结构、`plugin.toml` 清单字段、GUI 设置页 `ui.settingsList` / `ui.settingsRow` / `ui.switch` 写法与 RPC 响应处理方式。
   - <https://github.com/XH-Jie666/opencode-reasoning-translate>
3. **@max-null/dsh-chinese-thinking**：参考了通过向 system prompt 注入一段“中文思考约束”来控制国产模型推理语言的思路（该项目面向 DeepSeek Harness / DSH，并非 OpenCode 插件）。
   - <https://www.npmjs.com/package/@max-null/dsh-chinese-thinking>
4. **OpenCode 社区与插件生态**：感谢 `smarter-compact`、`opencode-quota-dashboard` 等本地插件提供的插件开发实践参考。

> 说明：以上项目仅作为文档、接口与思路参考；本仓库的业务代码为实现本插件功能而独立编写。

## 许可证

本项目采用 [MIT License](LICENSE) 开源。
