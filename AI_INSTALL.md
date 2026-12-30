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
