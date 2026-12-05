import "#/features/chat/layout/chat-layout.css";

import MainContent from "#/features/chat/layout/main-content/main-content";
import PrimarySidebar from "#/features/chat/layout/primary-sidebar/primary-sidebar";
import SecondarySidebar from "#/features/chat/layout/secondary-sidebar/secondary-sidebar";
import { SecondarySidebarProvider } from "#/features/chat/layout/secondary-sidebar/secondary-sidebar-provider";
import { chatNavigationItems } from "#/features/chat/navigation/navigation-fixtures";
import type { ChatNavItem } from "#/features/chat/navigation/navigation-types";
import { createFileRoute, Outlet, } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/authenticated")({

  component: AuthenticatedPage,
});

function AuthenticatedPage() {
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

          <MainContent>
            <Outlet />
          </MainContent>
        </div>
      </div>
    </SecondarySidebarProvider>
  );
}
