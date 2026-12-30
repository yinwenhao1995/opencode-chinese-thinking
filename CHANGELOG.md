# 更新日志

## v0.2.1（2026-12-31）

文档更新版，功能与 v0.2.0 相同。

### 新增

- `AI_INSTALL.md`：可直接复制给 AI 的中文安装说明，包含环境检查、CLI 安装、手动安装、SHA-256 校验、加载验证与桌面端授权步骤。
- README 新增“让 AI 帮你安装”章节，直接附完整可复制提示词。
- 打包文件列表加入 `AI_INSTALL.md`。

## v0.2.0（2026-12-31）

首个公开发行版。

### 新增

- 服务端插件：在 `context` 和 `compaction` 请求时向 system prompt 注入中文思考约束；按模型 ID 匹配国产模型（DeepSeek、Qwen、Kimi、GLM、MiniMax 等），术语、代码标识符、产品名可保留原文。
- 服务端 RPC：`chinese-thinking.get` / `chinese-thinking.setEnabled`，开关状态持久化到插件 storage。
- 桌面端 GUI 设置页：**设置 → 扩展 → 插件 → 中文思考约束** 中的“启用中文思考约束”开关与连接状态提示。
- 配置项：`enabled`、`models`、`prompt` 可在 `opencode.jsonc` 中自定义。
- 开源发布文件：中文 README、MIT LICENSE、CITATION.cff、发行包（`.tgz` / `.zip`）与 SHA-256 校验文件。

### 已知限制

- OpenCode Desktop 插件列表中的总开关只控制本插件的桌面界面（GUI），真正控制系统提示注入的是插件设置页里的“启用中文思考约束”开关。
- 模型是否严格遵循中文思考约束取决于具体模型与提示策略，插件只负责注入约束。

## v0.1.0（2026-12-30）

- 本地初版：仅含服务端 hook 与 `opencode.jsonc` 配置开关。
