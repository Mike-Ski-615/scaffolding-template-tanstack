import ChatPage from "#/features/chat/chat-page"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_chat/authenticated/")({
  component: ChatPage,
})