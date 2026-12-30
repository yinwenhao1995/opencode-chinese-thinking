import { Plugin } from "@opencode/plugin"
import { ChineseThinking } from "./rpc.js"

/**
 * 默认匹配的国产模型（按 model.id 做不区分大小写的子串匹配）。
 * 需要增减时改 opencode.jsonc 里本插件的 options.models。
 */
const DEFAULT_MODELS = [
  "deepseek",
  "qwen",
  "qwq",
  "kimi",
  "moonshot",
  "glm",
  "zhipu",
  "minimax",
  "ernie",
  "wenxin",
  "baichuan",
  "hunyuan",
  "doubao",
  "seed-",
  "seed1",
  "seed2",
  "spark",
  "step-",
  "longcat",
  "mimo",
  "internlm",
  "yi-",
  "ling-",
]

const MARKER = "思考语言约束（chinese-thinking）"
const STORAGE_KEY = "enabled"

const DEFAULT_PROMPT =
  `${MARKER}：进行内部推理（thinking / reasoning）时，默认使用中文思考，不要整段切换成英文。` +
  "中文思考时，专业术语、专有名词、代码标识符、API 名称、产品名或没有公认中文译名的词可以保留原文" +
  "（如 token、embedding、commit、DeepSeek、API），不必强行翻译。" +
  "最终回答的语言仍以用户的要求和提问语言为准。"

type ModelRef = {
  providerID?: string
  id?: string
}

type RequestEvent = {
  model?: ModelRef
  system: Array<{ type: string; text: string }>
}

function normalizeList(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined
  const list = value.filter((item): item is string => typeof item === "string" && item.trim() !== "")
  return list.length > 0 ? list : undefined
}

export default Plugin.define({
  id: "chinese-thinking",
  async setup(ctx) {
    const options = (ctx.options ?? {}) as Record<string, unknown>

    const configEnabled = options.enabled !== false
    const stored = await ctx.storage.get(STORAGE_KEY)
    let enabled = typeof stored === "boolean" ? stored : configEnabled

    const models = normalizeList(options.models) ?? DEFAULT_MODELS
    const customPrompt = typeof options.prompt === "string" ? options.prompt.trim() : ""
    const prompt = customPrompt ? `${MARKER}：${customPrompt}` : DEFAULT_PROMPT
    const patterns = models.map((item) => item.toLowerCase())

    const matches = (model?: ModelRef) => {
      const id = model?.id?.toLowerCase()
      if (!id) return false
      return patterns.some((pattern) => id.includes(pattern))
    }

    const apply = (event: RequestEvent) => {
      if (!enabled || !matches(event.model)) return
      if (!Array.isArray(event.system)) return
      if (event.system.some((part) => part.type === "text" && part.text.includes(MARKER))) return
      event.system.push({ type: "text", text: prompt })
    }

    const hooks = [
      await ctx.session.hook("context", apply),
      await ctx.session.hook("compaction", apply),
    ]

    const rpc = await ctx.rpc.register(ChineseThinking, {
      async get() {
        return { enabled }
      },
      async setEnabled(input) {
        const next = (input as { enabled?: unknown }).enabled === true
        enabled = next
        await ctx.storage.set(STORAGE_KEY, enabled)
        return { enabled }
      },
    })

    return async () => {
      await rpc.dispose()
      for (const hook of hooks) {
        await hook.dispose()
      }
    }
  },
})
