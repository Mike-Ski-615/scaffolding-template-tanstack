import * as v from "valibot"

const internalPathSchema = v.pipe(
  v.string(),
  v.check(
    (value) =>
      value.startsWith("/") &&
      !value.startsWith("//") &&
      !value.startsWith("/\\"),
    "跳转地址必须是应用内部路径"
  )
)

export const authSearchSchema = v.object({
  redirect: v.optional(internalPathSchema),
})

export function getSafeRedirectPath(value: unknown) {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.startsWith("/\\")
  ) {
    return "/"
  }

  return value
}
