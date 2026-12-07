import { Outlet, createFileRoute, redirect } from "@tanstack/react-router"

import ChatLoading from "#/features/chat/chat-loading"
import { ChatLayout } from "#/features/chat/layout/chat-layout"
import { conversationsQueryOptions } from "#/features/chat/sessions/session.queries"
import AppError from "#/features/errors/app-error"
import AppNotFound from "#/features/errors/app-not-found"
import { getSession } from "#/lib/auth/auth.functions"

export const Route = createFileRoute("/_app")({
  beforeLoad: async () => {
    const session = await getSession()

    if (!session) {
      throw redirect({
        to: "/login",
      })
    }
  },
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(conversationsQueryOptions)
  },
  component: AppLayout,
  errorComponent: AppError,
  notFoundComponent: AppNotFound,
  pendingComponent: ChatLoading,
})

function AppLayout() {
  return (
    <ChatLayout>
      <Outlet />
    </ChatLayout>
  )
}
