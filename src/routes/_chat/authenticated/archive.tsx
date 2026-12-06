import { createFileRoute } from "@tanstack/react-router";

import ChatSectionPage from "#/features/chat/sections/chat-section-page";

export const Route = createFileRoute("/_chat/authenticated/archive")({
  component: ArchivePage,
});

function ArchivePage() {
  return <ChatSectionPage title="归档" />;
}
