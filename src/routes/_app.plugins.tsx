import { createFileRoute } from "@tanstack/react-router"

import ChatSectionPage from "#/features/chat/sections/chat-section-page"

export const Route = createFileRoute("/_app/plugins")({
  component: PluginsPage,
  staticData: { navLabel: "插件" },
})

function PluginsPage() {
  return <ChatSectionPage title="插件" />
}
