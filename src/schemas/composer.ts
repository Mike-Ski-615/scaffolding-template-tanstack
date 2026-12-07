import { toLabel, type TokenInputValue } from "@ui-sdk/react/token-input"
import * as v from "valibot"

export const composerModelValues = ["sol", "pro", "mini"] as const
export const composerReasoningValues = ["low", "medium", "high"] as const

export type ComposerModel = (typeof composerModelValues)[number]
export type ComposerReasoning = (typeof composerReasoningValues)[number]

function isTokenInputValue(value: unknown): value is TokenInputValue {
  return (
    Array.isArray(value) &&
    value.every(
      (segment) =>
        typeof segment === "string" ||
        (typeof segment === "object" &&
          segment !== null &&
          "type" in segment &&
          typeof segment.type === "string" &&
          "value" in segment &&
          typeof segment.value === "string" &&
          "label" in segment &&
          typeof segment.label === "string")
    )
  )
}

export function isComposerMessageEmpty(message: TokenInputValue) {
  return toLabel(message).trim().length === 0
}

export const composerSchema = v.object({
  message: v.custom<TokenInputValue>(
    (value) => isTokenInputValue(value) && !isComposerMessageEmpty(value),
    "请输入消息"
  ),
  model: v.picklist(composerModelValues),
  reasoning: v.picklist(composerReasoningValues),
})

export type ComposerFormValues = v.InferOutput<typeof composerSchema>
