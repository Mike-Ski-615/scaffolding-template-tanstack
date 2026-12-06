import { Link } from "@tanstack/react-router";
import { Command } from "lucide-react";

import { Button } from "@ui-sdk/react/button";
import { chatNavigationItems } from "#/features/chat/navigation/navigation-fixtures";
import type { ChatNavItem } from "#/features/chat/navigation/navigation-types";

import { useSecondarySidebarController } from "../secondary-sidebar/use-secondary-sidebar-controller";
import PrimarySidebarFooter from "./primary-sidebar-footer";

export type PrimarySidebarProps = {
  activeItem: ChatNavItem;
  onOpenHome: () => void;
  viewTransitionToHome: boolean;
};

export default function PrimarySidebar({
  activeItem,
  onOpenHome,
  viewTransitionToHome,
}: PrimarySidebarProps) {
  const { openSidebar } = useSecondarySidebarController();

  return (
    <aside
      aria-label="主侧边栏"
      className={
        "relative flex w-0 min-w-0 shrink-0 grow-0 basis-0 flex-col overflow-hidden " +
        "bg-sidebar text-sidebar-foreground opacity-0 blur-[2px] invisible pointer-events-none " +
        "[transition:width_250ms_cubic-bezier(0.4,0,1,1),flex-basis_250ms_cubic-bezier(0.4,0,1,1),opacity_150ms_ease-out,filter_150ms_ease-out,margin-block_300ms_ease-out,margin-inline-start_300ms_ease-out,visibility_0s_linear_250ms] " +
        "sm:w-12 sm:basis-12 sm:opacity-100 sm:blur-[0px] sm:visible sm:pointer-events-auto " +
        "sm:[transition:width_300ms_cubic-bezier(0.22,1,0.36,1),flex-basis_300ms_cubic-bezier(0.22,1,0.36,1),opacity_200ms_ease-out,filter_200ms_ease-out,margin-block_300ms_ease-out,margin-inline-start_300ms_ease-out,visibility_0s_linear_0s] " +
        "motion-reduce:transition-none! xl:my-2 xl:ms-2" +
        " [view-transition-name:primary-sidebar]"
      }
      data-slot="primary-sidebar"
    >
      <header className="flex shrink-0 flex-col gap-2 p-2">
        <Button
          aria-label="聊天首页"
          data-icon="true"
          data-variant="ghost"
          onClick={onOpenHome}
        >
          <Command aria-hidden="true" />
        </Button>
      </header>

      <nav
        aria-label="主导航"
        className="flex min-h-0 flex-1 flex-col overflow-hidden p-2"
      >
        <ul className="flex w-full min-w-0 flex-col gap-1">
          {chatNavigationItems.map((item) => {
            const isActive = activeItem.id === item.id;

            return (
              <li key={item.id}>
                <Button
                  aria-current={isActive ? "page" : undefined}
                  aria-label={item.label}
                  data-icon="true"
                  data-selected={isActive ? "" : undefined}
                  data-variant="ghost"
                  onClick={openSidebar}
                  render={
                    <Link
                      to={item.to}
                      viewTransition={
                        item.id === "conversations" && viewTransitionToHome
                      }
                    />
                  }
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
