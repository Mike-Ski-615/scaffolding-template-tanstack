import { Outlet, createFileRoute, redirect } from "@tanstack/react-router"

import ChatLoading from "#/features/chat/chat-loading"
import { ChatLayout } from "#/features/chat/layout/chat-layout"
import AppError from "#/features/errors/app-error"
import AppNotFound from "#/features/errors/app-not-found"
import { getSession } from "#/lib/auth/auth.functions"

export const Route = createFileRoute("/_app")({
  beforeLoad: async ({ location }) => {
    const session = await getSession()

    if (!session) {
      throw redirect({
        search: { redirect: location.href },
        to: "/login",
      })
    }
  },
  component: AppLayout,
  errorComponent: AppError,
  notFoundComponent: AppNotFound,
  pendingComponent: ChatLoading,
})

function AppLayout() {
  const { sessionStore } = Route.useRouteContext()

  return (
    <ChatLayout sessionStore={sessionStore}>
      <Outlet />
    </ChatLayout>
  )
}
