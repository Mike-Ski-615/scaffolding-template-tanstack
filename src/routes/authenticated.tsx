import { ChatLayout } from "#/features/chat/layout/chat-layout";
import { getSession } from "#/lib/auth/auth.functions";
import {
  createFileRoute,
  Outlet,
  redirect,
} from "@tanstack/react-router";

export const Route = createFileRoute("/authenticated")({
  beforeLoad: async () => {
    const session = await getSession();

    if (!session) {
      throw redirect({
        to: "/auth/login",
      });
    }
  },
  component: AuthenticatedPage,
});

function AuthenticatedPage() {
  return (
    <ChatLayout>
      <Outlet />
    </ChatLayout>
  );
}
