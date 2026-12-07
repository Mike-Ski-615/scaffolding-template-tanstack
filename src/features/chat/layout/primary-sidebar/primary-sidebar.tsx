import { Link } from "@tanstack/react-router";
import { Command } from "lucide-react";

import { Button } from "@ui-sdk/react/button";
import { chatNavigationItems } from "#/features/chat/navigation/navigation-fixtures";
import { useIsConversationRoute } from "#/features/chat/navigation/use-is-conversation-route";
import { useIsSessionRoute } from "#/features/chat/navigation/use-is-session-route";

import { useSecondarySidebarController } from "../secondary-sidebar/use-secondary-sidebar-controller";
import PrimarySidebarFooter from "./primary-sidebar-footer";

export default function PrimarySidebar() {
  const { openSidebar } = useSecondarySidebarController();
  const isConversationRoute = useIsConversationRoute();
  const isSessionRoute = useIsSessionRoute();

  return (
    <aside
      aria-label="主侧边栏"
      className={
        "relative flex w-0 min-w-0 shrink-0 grow-0 basis-0 flex-col overflow-hidden " +
        "bg-sidebar text-sidebar-foreground opacity-0 blur-[2px] invisible pointer-events-none " +
        "[transition:width_250ms_cubic-bezier(0.4,0,1,1),flex-basis_250ms_cubic-bezier(0.4,0,1,1),opacity_150ms_ease-out,filter_150ms_ease-out,margin-block_300ms_ease-out,margin-inline-start_300ms_ease-out,visibility_0s_linear_250ms] " +
        "sm:w-12 sm:basis-12 sm:opacity-100 sm:blur-[0px] sm:visible sm:pointer-events-auto " +
        "sm:[transition:width_300ms_cubic-bezier(0.22,1,0.36,1),flex-basis_300ms_cubic-bezier(0.22,1,0.36,1),opacity_200ms_ease-out,filter_200ms_ease-out,margin-block_300ms_ease-out,margin-inline-start_300ms_ease-out,visibility_0s_linear_0s] " +
        "motion-reduce:transition-none! xl:my-2 xl:ms-2"
      }
      data-slot="primary-sidebar"
    >
      <header className="flex shrink-0 flex-col gap-2 p-2">
        <Button
          aria-label="聊天首页"
          data-icon="true"
          data-variant="ghost"
          render={<Link to="/" />}
        >
          <Command aria-hidden="true" />
        </Button>
      </header>

      <nav
        aria-label="主导航"
        className="flex min-h-0 flex-1 flex-col overflow-hidden p-2"
      >
        <ul className="flex w-full min-w-0 flex-col gap-1">
          {chatNavigationItems.map((item) => (
            <li key={item.id}>
              <Button
                aria-current={
                  item.id === "conversations" && isConversationRoute
                    ? "page"
                    : undefined
                }
                aria-label={item.label}
                data-icon="true"
                data-selected={
                  item.id === "conversations" && isConversationRoute
                    ? ""
                    : undefined
                }
                data-variant="ghost"
                onClick={openSidebar}
                render={
                  <Link
                    activeProps={{ "data-selected": "" }}
                    to={item.to}
                    viewTransition={
                      item.id === "conversations" && isSessionRoute
                    }
                  />
                }
              >
                <item.icon aria-hidden="true" />
              </Button>
            </li>
          ))}
        </ul>
      </nav>

      <PrimarySidebarFooter />
    </aside>
  );
}
