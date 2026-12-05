
import { Link } from "@tanstack/react-router";
import { Command } from "lucide-react";

import { Button } from "@ui-sdk/react/button";
import { chatNavigationItems } from "@/features/chat/navigation/navigation-fixtures";
import type { ChatNavItem } from "@/features/chat/navigation/navigation-types";

import { useSecondarySidebarController } from "../secondary-sidebar/use-secondary-sidebar-controller";
import PrimarySidebarFooter from "./primary-sidebar-footer";

export type PrimarySidebarProps = {
  activeItem: ChatNavItem;
  onSelect: (item: ChatNavItem) => void;
};

export default function PrimarySidebar({
  activeItem,
  onSelect,
}: PrimarySidebarProps) {
  const { openSidebar } = useSecondarySidebarController();

  return (
    <aside
      aria-label="主侧边栏"
      className="relative"
      data-slot="primary-sidebar"
    >
      <header className="flex shrink-0 flex-col gap-2 p-1.5">
        <Button aria-label="聊天首页" render={<Link to="/authenticated" />}>
          <Command aria-hidden="true" />
        </Button>
      </header>

      <nav
        aria-label="主导航"
        className="flex min-h-0 flex-1 flex-col overflow-hidden p-1.5"
      >
        <ul className="flex w-full min-w-0 flex-col gap-1">
          {chatNavigationItems.map((item) => {
            const isActive = activeItem.id === item.id;

            return (
              <li key={item.id}>
                <Button
                  aria-current={isActive ? "page" : undefined}
                  aria-label={item.label}
                  onClick={() => {
                    openSidebar();
                    onSelect(item);
                  }}
                >
                  <item.icon aria-hidden="true" />
                </Button>
              </li>
            );
          })}
        </ul>
      </nav>

      <PrimarySidebarFooter />
    </aside>
  );
}
