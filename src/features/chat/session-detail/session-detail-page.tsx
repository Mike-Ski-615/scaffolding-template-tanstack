import { TokenComposer } from "#/features/chat/composer/token-composer"

type SessionDetailPageProps = {
  sessionId: string
}

export default function SessionDetailPage({
  sessionId,
}: SessionDetailPageProps) {
  return (
    <section
      aria-label={`会话 ${sessionId}`}
      className="flex flex-1 items-end justify-center px-4 pb-4"
      data-slot="chat-page"
      data-panel="session"
    >
      <TokenComposer sessionId={sessionId} />
    </section>
  )
}
