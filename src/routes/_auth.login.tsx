import { createFileRoute } from "@tanstack/react-router"

import LoginPage from "#/features/auth/login/login-page"

export const Route = createFileRoute("/_auth/login")({
  component: LoginRoute,
})

function LoginRoute() {
  const { redirect } = Route.useSearch()

  return <LoginPage redirectTo={redirect} />
}
