import { Outlet, createFileRoute, redirect } from "@tanstack/react-router"

import { getSession } from "#/lib/auth/auth.functions"
import {
  authSearchSchema,
  getSafeRedirectPath,
} from "#/schemas/navigation"

export const Route = createFileRoute("/_auth")({
  validateSearch: authSearchSchema,
  beforeLoad: async ({ location }) => {
    const session = await getSession()

    if (session) {
      const redirectTo = (location.search as { redirect?: string }).redirect

      throw redirect({
        href: getSafeRedirectPath(redirectTo),
      })
    }
  },
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Outlet />
      </div>
    </main>
  )
}
