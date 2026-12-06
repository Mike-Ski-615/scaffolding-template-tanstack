import { getSession } from "#/lib/auth/auth.functions";
import {
  createFileRoute,
  Outlet,
  redirect,
} from "@tanstack/react-router";

export const Route = createFileRoute("/_chat/authenticated")({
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
  return <Outlet />;
}
