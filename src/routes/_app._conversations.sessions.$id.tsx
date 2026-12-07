import { useSuspenseQuery } from "@tanstack/react-query"
import { createFileRoute, notFound } from "@tanstack/react-router"

import SessionDetailPage from "#/features/chat/session-detail/session-detail-page"
import {
  conversationQueryOptions,
  messagesQueryOptions,
} from "#/features/chat/sessions/session.queries"

export const Route = createFileRoute("/_app/_conversations/sessions/$id")({
  loader: async ({ context, params }) => {
    const [conversation] = await Promise.all([
      context.queryClient.ensureQueryData(conversationQueryOptions(params.id)),
      context.queryClient.ensureQueryData(messagesQueryOptions(params.id)),
    ])

    if (!conversation) {
      throw notFound()
    }
  },
  component: SessionDetailRoute,
  staticData: { navLabel: "会话" },
})

function SessionDetailRoute() {
  const { id } = Route.useParams()
  const { data: conversation } = useSuspenseQuery(
    conversationQueryOptions(id)
  )
  const { data: messages } = useSuspenseQuery(messagesQueryOptions(id))

  if (!conversation) {
    return null
  }

  return <SessionDetailPage conversation={conversation} messages={messages} />
}
