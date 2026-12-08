import { Outlet, createFileRoute, redirect } from "@tanstack/react-router"

import { getSession } from "#/lib/auth/auth.functions"

export const Route = createFileRoute("/_auth")({
  beforeLoad: async () => {
    const session = await getSession()

    if (session) {
      throw redirect({
        to: "/",
      })
    }
  },
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <main className="safe-frame flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Outlet />
      </div>
    </main>
  )
}
