import { createFileRoute } from "@tanstack/react-router"

import ChatSectionPage from "#/features/chat/sections/chat-section-page"

export const Route = createFileRoute("/_app/archive")({
  component: ArchivePage,
  staticData: { navLabel: "归档" },
})

function ArchivePage() {
  return <ChatSectionPage title="归档" />
}
