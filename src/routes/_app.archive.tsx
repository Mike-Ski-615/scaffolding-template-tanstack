import { createFileRoute } from "@tanstack/react-router"

import ArchivePage from "#/features/chat/sections/archive-page"

export const Route = createFileRoute("/_app/archive")({
  component: ArchivePage,
  staticData: { navLabel: "归档" },
})
