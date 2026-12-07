import { createFileRoute } from "@tanstack/react-router"

import ChatSectionPage from "#/features/chat/sections/chat-section-page"

export const Route = createFileRoute("/_app/library")({
  component: LibraryPage,
  staticData: { navLabel: "资料库" },
})

function LibraryPage() {
  return <ChatSectionPage title="资料库" />
}
