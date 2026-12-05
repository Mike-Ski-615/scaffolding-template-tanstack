
import { useState, type ReactNode } from "react"

import { chatNavigationItems } from "@/features/chat/navigation/navigation-fixtures"
import type { ChatNavItem } from "@/features/chat/navigation/navigation-types"

import MainContent from "./main-content/main-content"
import PrimarySidebar from "./primary-sidebar/primary-sidebar"
import SecondarySidebar from "./secondary-sidebar/secondary-sidebar"
import SecondarySidebarHandle from "./secondary-sidebar/secondary-sidebar-handle"
import { SecondarySidebarLayout } from "./secondary-sidebar/secondary-sidebar-parts"
import { SecondarySidebarProvider } from "./secondary-sidebar/secondary-sidebar-provider"
import { useSecondarySidebarController } from "./secondary-sidebar/use-secondary-sidebar-controller"

export function ChatLayout({ children }: { children: ReactNode }) {
  const [activeItem, setActiveItem] = useState(chatNavigationItems[0])

  const handleNavItemSelect = (item: ChatNavItem) => {
    setActiveItem(item)
  }

  return (
    <SecondarySidebarProvider>
      <ChatLayoutContent
        activeItem={activeItem}
        onSelect={handleNavItemSelect}
      >
        {children}
      </ChatLayoutContent>
    </SecondarySidebarProvider>
  )
}

function ChatLayoutContent({
  activeItem,
  children,
  onSelect,
}: {
  activeItem: ChatNavItem
  children: ReactNode
  onSelect: (item: ChatNavItem) => void
}) {
  const { setWidth, width } = useSecondarySidebarController()

  return (
    <div className="group/sidebar-wrapper" data-slot="sidebar-wrapper">
      <div data-slot="chat-layout-body">
        <PrimarySidebar activeItem={activeItem} onSelect={onSelect} />

        <SecondarySidebarLayout
          aria-label="二级侧边栏与主内容"
          width={width}
          onWidthChange={(nextWidth) => setWidth(nextWidth)}
          className="flex min-h-0 min-w-0 flex-1 overflow-clip max-md:contents"
        >
          <div className="secondary-sidebar-panel min-h-0 min-w-0 overflow-clip">
            <SecondarySidebar
              activeItem={activeItem}
              onSelect={onSelect}
            />
          </div>

          <SecondarySidebarHandle className="max-md:hidden" />

          <div className="main-content-panel min-h-0 min-w-0 flex-1 overflow-clip">
            <MainContent>{children}</MainContent>
          </div>
        </SecondarySidebarLayout>
      </div>
    </div>
  )
}
