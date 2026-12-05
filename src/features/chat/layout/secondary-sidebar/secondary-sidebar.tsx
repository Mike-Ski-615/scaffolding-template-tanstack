
import type { ChatNavItem } from "@/features/chat/navigation/navigation-types"
import { useSessionCollection } from "@/features/chat/sessions/session-collection"
import { sessionFixtures } from "@/features/chat/sessions/session-fixtures"

import SecondarySidebarFooter from "./footer/secondary-sidebar-footer"
import SecondarySidebarHeader from "./secondary-sidebar-header"
import SessionList from "./session-list/session-list"

export type SecondarySidebarProps = {
  activeItem: ChatNavItem
  onSelect: (item: ChatNavItem) => void
}

export default function SecondarySidebar({
  activeItem,
  onSelect,
}: SecondarySidebarProps) {
  const { applySessionAction, sessions } = useSessionCollection(sessionFixtures)

  return (
    <aside
      aria-label="会话侧边栏"
      data-slot="secondary-sidebar"
      className="relative"
    >
      <SecondarySidebarHeader activeItem={activeItem} />

      {sessions.length === 0 && (
        <div
          className="flex min-h-0 flex-1 items-center justify-center p-4"
          data-slot="secondary-empty-state"
        >
          <p className="text-sm leading-5 font-medium text-muted-foreground">
            暂无会话
          </p>
        </div>
      )}

      {sessions.length > 0 && (
        <SessionList
          onSessionAction={applySessionAction}
          sessions={sessions}
        />
      )}

      <SecondarySidebarFooter
        activeItem={activeItem}
        onSelect={onSelect}
      />
    </aside>
  )
}
