import "#/features/chat/layout/chat-layout.css";

import { ChatLayout } from "#/features/chat/layout/chat-layout";
import { createFileRoute, Outlet, } from "@tanstack/react-router";

export const Route = createFileRoute("/authenticated")({

  component: AuthenticatedPage,
});

function AuthenticatedPage() {
  return (
    <ChatLayout>
      <Outlet />
    </ChatLayout>
  );
}
