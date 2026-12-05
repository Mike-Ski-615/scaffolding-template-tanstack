
import { useState, type ReactNode } from "react"

import { chatNavigationItems } from "@/features/chat/navigation/navigation-fixtures"
import type { ChatNavItem } from "@/features/chat/navigation/navigation-types"
import {
  useSessionCollection,
  type SessionCollectionAction,
} from "@/features/chat/sessions/session-collection"
import { sessionFixtures } from "@/features/chat/sessions/session-fixtures"
import type { ChatSession } from "@/features/chat/sessions/session-types"

import MainContent from "./main-content/main-content"
import PrimarySidebar from "./primary-sidebar/primary-sidebar"
import SecondarySidebar from "./secondary-sidebar/secondary-sidebar"
import SecondarySidebarHandle from "./secondary-sidebar/secondary-sidebar-handle"
import { SecondarySidebarLayout } from "./secondary-sidebar/secondary-sidebar-parts"
import { SecondarySidebarProvider } from "./secondary-sidebar/secondary-sidebar-provider"
import { useSecondarySidebarController } from "./secondary-sidebar/use-secondary-sidebar-controller"

export function ChatLayout({ children }: { children: ReactNode }) {
  const [activeItem, setActiveItem] = useState(chatNavigationItems[0])
  const { applySessionAction, sessions } = useSessionCollection(sessionFixtures)

  const handleNavItemSelect = (item: ChatNavItem) => {
    setActiveItem(item)
  }

  return (
    <SecondarySidebarProvider>
      <ChatLayoutContent
        activeItem={activeItem}
        onSessionAction={applySessionAction}
        onSelect={handleNavItemSelect}
        sessions={sessions}
      >
        {children}
      </ChatLayoutContent>
    </SecondarySidebarProvider>
  )
}

function ChatLayoutContent({
  activeItem,
  children,
  onSessionAction,
  onSelect,
  sessions,
}: {
  activeItem: ChatNavItem
  children: ReactNode
  onSessionAction: (id: string, action: SessionCollectionAction) => void
  onSelect: (item: ChatNavItem) => void
  sessions: ChatSession[]
}) {
  const { setWidth, width } = useSecondarySidebarController()

  return (
    <div
      className={
        "group/sidebar-wrapper relative flex h-dvh min-h-0 w-full flex-row overflow-hidden bg-sidebar"
      }
      data-has-sessions={sessions.length > 0 ? "true" : "false"}
      data-slot="sidebar-wrapper"
    >
      <PrimarySidebar activeItem={activeItem} onSelect={onSelect} />

      <SecondarySidebarLayout
        aria-label="二级侧边栏与主内容"
        width={width}
        onWidthChange={(nextWidth) => setWidth(nextWidth)}
        className="group/secondary-sidebar-layout flex min-h-0 min-w-0 flex-1 overflow-clip"
      >
        <SecondarySidebar
          activeItem={activeItem}
          onSessionAction={onSessionAction}
          onSelect={onSelect}
          sessions={sessions}
        />

        <SecondarySidebarHandle />

        <MainContent>{children}</MainContent>
      </SecondarySidebarLayout>
    </div>
  )
}
