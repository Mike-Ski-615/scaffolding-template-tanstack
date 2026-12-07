import { createFileRoute, notFound } from "@tanstack/react-router"

import SessionDetailPage from "#/features/chat/session-detail/session-detail-page"

export const Route = createFileRoute("/_app/_conversations/sessions/$id")({
  loader: ({ context, params }) => {
    const session = context.sessionStore.getSession(params.id)

    if (!session) {
      throw notFound()
    }

    return { sessionId: session.id }
  },
  component: SessionDetailRoute,
  staticData: { navLabel: "会话" },
})

function SessionDetailRoute() {
  const { id } = Route.useParams()

  return <SessionDetailPage sessionId={id} />
}
