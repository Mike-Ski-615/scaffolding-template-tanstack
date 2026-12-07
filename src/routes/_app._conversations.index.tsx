import { createFileRoute } from "@tanstack/react-router"

import ChatPage from "#/features/chat/chat-page"

export const Route = createFileRoute("/_app/_conversations/")({
  component: ChatPage,
  staticData: { navLabel: "会话" },
})
