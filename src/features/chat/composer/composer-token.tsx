import {
  TokenInputToken,
  TokenInputTokenRemove,
  type Token,
} from "@ui-sdk/react/token-input"
import {
  CodeIcon,
  FileIcon,
  LoaderCircleIcon,
  XIcon,
} from "lucide-react"

export function ComposerToken({ token }: { token: Token }) {
  return (
    <TokenInputToken>
      {token.status === "pending" && (
        <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
      )}
      {token.status === "unresolved" && <XIcon aria-hidden="true" />}
      {token.type === "file" && <FileIcon aria-hidden="true" />}
      {token.type === "skill" && <CodeIcon aria-hidden="true" />}
      {token.value}
      <TokenInputTokenRemove>
        <XIcon aria-hidden="true" />
      </TokenInputTokenRemove>
    </TokenInputToken>
  )
}
