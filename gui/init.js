"use strict"

const plugin = require("@opencode/plugin")
const ui = require("@opencode/ui")

const RPC_ID = "chinese-thinking"

function unwrap(res) {
  const json = res && res.json
  if (json && typeof json === "object" && json.output && typeof json.output === "object") return json.output
  return json
}

function responseError(res) {
  const json = res && res.json
  if (json && typeof json === "object") {
    if (typeof json.message === "string" && json.message) return json.message
    if (json.data && typeof json.data.message === "string" && json.data.message) return json.data.message
  }
  if (res && typeof res.error === "string" && res.error) return res.error
  if (res && typeof res.status === "number" && res.status) return `HTTP ${res.status}`
  return "操作失败"
}

function reason(error) {
  if (error instanceof Error) return error.message
  if (error && typeof error === "object" && "message" in error) return String(error.message)
  return String(error)
}

module.exports = plugin.defineWindow((ctx) => {
  const Server = ctx.GetService("Server")
  const changed = ctx.CreateSignal()

  let state = { ready: false, enabled: false, error: "" }
  let saving = false

  function update(patch) {
    state = Object.assign({}, state, patch)
    changed.Fire()
  }

  async function refresh() {
    if (!Server.IsLive()) {
      update({ ready: false, error: "" })
      return
    }
    try {
      const res = await Server.RpcAsync(RPC_ID, "get", {})
      const json = unwrap(res)
      if (res && res.ok && json && typeof json.enabled === "boolean") {
        update({ ready: true, enabled: json.enabled, error: "" })
      } else {
        update({ ready: false, error: responseError(res) })
      }
    } catch (error) {
      update({ ready: false, error: reason(error) })
    }
  }

  async function setEnabled(next) {
    if (saving) return
    const previous = state.enabled
    saving = true
    update({ enabled: next, error: "" })
    try {
      const res = await Server.RpcAsync(RPC_ID, "setEnabled", { enabled: next })
      const json = unwrap(res)
      saving = false
      if (res && res.ok && json && typeof json.enabled === "boolean") {
        update({ ready: true, enabled: json.enabled, error: "" })
      } else {
        update({ enabled: previous, error: responseError(res) })
      }
    } catch (error) {
      saving = false
      update({ enabled: previous, error: reason(error) })
    }
  }

  function renderSettings(view) {
    const version = [changed.Version(), state.ready ? 1 : 0, state.enabled ? 1 : 0, state.error, saving ? 1 : 0].join("|")
    return view.Memo("chinese-thinking-settings", version, () => {
      const statusText = !state.ready ? "服务端插件未连接" : state.enabled ? "已开启" : "已关闭"
      return ui.col({ w: "full", gap: 16, pb: 24 }, [
        ui.settingsList({ title: "中文思考约束" }, [
          ui.settingsRow(
            {
              id: "chinese-thinking.enabled",
              title: "启用中文思考约束",
              description: "对 DeepSeek、Qwen、Kimi、GLM 等国产模型生效：思考时默认使用中文，术语可保留原文。",
            },
            ui.switch({
              key: "chinese-thinking-enabled",
              checked: state.ready && state.enabled,
              disabled: !state.ready || saving,
              onChange: view.Handler((event) => {
                void setEnabled(!!event.checked)
              }),
            }),
          ),
        ]),
        ui.text("状态：" + statusText, {
          size: 12,
          color: state.ready ? "text-weak" : "status-danger",
          wrap: true,
        }),
        state.error
          ? ui.text("错误：" + state.error, { size: 12, color: "status-danger", wrap: true })
          : null,
      ])
    })
  }

  ctx.AddSettingsPage({
    id: "chinese-thinking",
    title: "中文思考约束",
    description: "国产模型思考时默认使用中文，术语可以保留原文。",
    render: renderSettings,
  })

  Server.Connected.Connect(() => {
    void refresh()
  })
  void refresh()
})
