import { createFileRoute } from "@tanstack/react-router"

import SessionDetailPage from "#/features/chat/session-detail/session-detail-page"

export const Route = createFileRoute("/_chat/authenticated/session/$id")({
  component: SessionDetailRoute,
})

function SessionDetailRoute() {
  const { id } = Route.useParams()

  return <SessionDetailPage sessionId={id} />
}
