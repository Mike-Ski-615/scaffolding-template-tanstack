
import { useState, type ReactNode } from "react"

import { chatNavigationItems } from "@/features/chat/navigation/navigation-fixtures"
import type { ChatNavItem } from "@/features/chat/navigation/navigation-types"

import MainContent from "./main-content/main-content"
import PrimarySidebar from "./primary-sidebar/primary-sidebar"
import SecondarySidebar from "./secondary-sidebar/secondary-sidebar"
import { SecondarySidebarProvider } from "./secondary-sidebar/secondary-sidebar-provider"

export function ChatLayout({ children }: { children: ReactNode }) {
  const [activeItem, setActiveItem] = useState(chatNavigationItems[0])

  const handleNavItemSelect = (item: ChatNavItem) => {
    setActiveItem(item)
  }

  return (
    <SecondarySidebarProvider>
      <div className="group/sidebar-wrapper" data-slot="sidebar-wrapper">
        <div data-slot="chat-layout-body">
          <PrimarySidebar
            activeItem={activeItem}
            onSelect={handleNavItemSelect}
          />

          <SecondarySidebar
            activeItem={activeItem}
            onSelect={handleNavItemSelect}
          />

          <MainContent>{children}</MainContent>
        </div>
      </div>
    </SecondarySidebarProvider>
  )
}
