import { createFileRoute } from "@tanstack/react-router";

import ChatSectionPage from "#/features/chat/sections/chat-section-page";

export const Route = createFileRoute("/_chat/authenticated/library")({
  component: LibraryPage,
});

function LibraryPage() {
  return <ChatSectionPage title="资料库" />;
}
