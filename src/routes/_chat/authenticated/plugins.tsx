import { createFileRoute } from "@tanstack/react-router";

import ChatSectionPage from "#/features/chat/sections/chat-section-page";

export const Route = createFileRoute("/_chat/authenticated/plugins")({
  component: PluginsPage,
});

function PluginsPage() {
  return <ChatSectionPage title="插件" />;
}
