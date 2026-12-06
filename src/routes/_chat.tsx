import { createFileRoute, Outlet } from "@tanstack/react-router"

import { ChatLayout } from "#/features/chat/layout/chat-layout"

export const Route = createFileRoute("/_chat")({
  component: ChatLayoutRoute,
})

function ChatLayoutRoute() {
  return (
    <ChatLayout>
      <Outlet />
    </ChatLayout>
  )
}
