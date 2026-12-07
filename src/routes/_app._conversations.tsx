import { Outlet, createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/_app/_conversations")({
  component: Outlet,
  staticData: { navId: "conversations" },
})
