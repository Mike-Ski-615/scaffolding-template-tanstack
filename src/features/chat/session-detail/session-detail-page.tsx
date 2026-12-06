import { TokenComposer } from "#/features/chat/composer/token-composer"

type SessionDetailPageProps = {
  sessionId: string
}

export default function SessionDetailPage({
  sessionId,
}: SessionDetailPageProps) {
  return (
    <main
      aria-label={`会话 ${sessionId}`}
      className="flex min-h-full items-end justify-center px-4 pb-4"
      data-panel="session"
    >
      <TokenComposer />
    </main>
  )
}
