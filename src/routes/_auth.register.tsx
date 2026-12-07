import { createFileRoute } from "@tanstack/react-router"

import RegisterPage from "#/features/auth/register/register-page"

export const Route = createFileRoute("/_auth/register")({
  component: RegisterRoute,
})

function RegisterRoute() {
  const { redirect } = Route.useSearch()

  return <RegisterPage redirectTo={redirect} />
}
