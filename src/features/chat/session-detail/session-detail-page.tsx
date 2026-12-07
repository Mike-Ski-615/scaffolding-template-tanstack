import { TokenComposer } from "#/features/chat/composer/token-composer"
import type {
  ChatMessage,
  ChatSession,
} from "#/features/chat/sessions/session-types"

import MessageList from "./message-list"

type SessionDetailPageProps = {
  conversation: ChatSession
  messages: ChatMessage[]
}

export default function SessionDetailPage({
  conversation,
  messages,
}: SessionDetailPageProps) {
  return (
    <section
      aria-label={conversation.title}
      className="flex h-full min-h-0 flex-1 flex-col"
      data-slot="chat-page"
      data-panel="session"
    >
      <MessageList messages={messages} />
      <div className="flex justify-center px-4 pb-2">
        <TokenComposer sessionId={conversation.id} />
      </div>
    </section>
  )
}
