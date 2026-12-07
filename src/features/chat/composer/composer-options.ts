import type { ComposerModel, ComposerReasoning } from "#/schemas/composer"

export type ComposerOption<T extends string> = {
  value: T
  label: string
}

export const composerFiles = [
  { value: "src/app.tsx", label: "app.tsx", keywords: ["src"] },
  { value: "src/routes.ts", label: "routes.ts", keywords: ["src"] },
  { value: "src/styles.css", label: "styles.css", keywords: ["src"] },
  { value: "README.md", label: "README.md" },
  { value: "package.json", label: "package.json" },
]

export const composerSkills = [
  {
    value: "search",
    label: "search",
    arguments: [{ name: "query", hint: "<query>", required: true }],
  },
  { value: "review", label: "review" },
  { value: "summarize", label: "summarize" },
]

export const composerModels: readonly ComposerOption<ComposerModel>[] = [
  { value: "sol", label: "ChatGPT 6.1 Sol" },
  { value: "pro", label: "ChatGPT 6.1 Pro" },
  { value: "mini", label: "ChatGPT 6.1 Mini" },
]

export const composerReasoningOptions: readonly ComposerOption<ComposerReasoning>[] =
  [
    { value: "low", label: "低" },
    { value: "medium", label: "中" },
    { value: "high", label: "高" },
  ]

export const defaultComposerModel: ComposerModel = "sol"
export const defaultComposerReasoning: ComposerReasoning = "high"
