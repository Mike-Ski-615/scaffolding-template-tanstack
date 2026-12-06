import type { ChatNavItem } from "#/features/chat/navigation/navigation-types";
import type { SessionCollectionAction } from "#/features/chat/sessions/session-collection";
import type { ChatSession } from "#/features/chat/sessions/session-types";

import SecondarySidebarFooter from "./footer/secondary-sidebar-footer";
import SecondarySidebarHeader from "./secondary-sidebar-header";
import SessionList from "./session-list/session-list";

export type SecondarySidebarProps = {
  activeItem: ChatNavItem;
  onSessionAction: (id: string, action: SessionCollectionAction) => void;
  onOpenSession: (id: string) => void;
  selectedId?: string;
  sessions: ChatSession[];
};

export default function SecondarySidebar({
  activeItem,
  onSessionAction,
  onOpenSession,
  selectedId,
  sessions,
}: SecondarySidebarProps) {
  return (
    <aside
      aria-label="会话侧边栏"
      className={
        "relative flex min-h-0 min-w-0 shrink-0 grow-0 basis-(--secondary-sidebar-width) self-stretch flex-col overflow-clip " +
        "w-(--secondary-sidebar-width) bg-sidebar text-sidebar-foreground [--secondary-sidebar-content-width:max(100%,320px)] " +
        "filter-[blur(var(--secondary-sidebar-blur,0px))] transform-[translateX(var(--secondary-sidebar-shift,0px))] " +
        "[transition:width_500ms_cubic-bezier(0.22,1,0.36,1),flex-basis_500ms_cubic-bezier(0.22,1,0.36,1),filter_500ms_cubic-bezier(0.22,1,0.36,1),transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_150ms_ease-out,visibility_0s_linear_0s,margin-block_300ms_ease-out] " +
        "md:group-data-collapsed/secondary-sidebar-layout:opacity-0 " +
        "group-data-dragging/secondary-sidebar-layout:transition-none " +
        "max-md:filter-none! max-md:transform-none! " +
        "max-md:group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:w-full " +
        "max-md:group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:basis-full " +
        "max-md:group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:visible " +
        "max-md:group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:pointer-events-auto " +
        "max-md:group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:opacity-100 " +
        "max-md:group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:[transition:width_500ms_cubic-bezier(0.22,1,0.36,1),flex-basis_500ms_cubic-bezier(0.22,1,0.36,1),opacity_150ms_ease-out,visibility_0s_linear_0s] " +
        "max-md:group-data-[has-sessions=false]/sidebar-wrapper:w-0 " +
        "max-md:group-data-[has-sessions=false]/sidebar-wrapper:basis-0 " +
        "max-md:group-data-[has-sessions=false]/sidebar-wrapper:invisible " +
        "max-md:group-data-[has-sessions=false]/sidebar-wrapper:pointer-events-none " +
        "max-md:group-data-[has-sessions=false]/sidebar-wrapper:[transition:width_500ms_cubic-bezier(0.22,1,0.36,1),flex-basis_500ms_cubic-bezier(0.22,1,0.36,1),opacity_150ms_ease-out,visibility_0s_linear_500ms] " +
        "max-md:group-has-data-[panel=session]/sidebar-wrapper:w-0 " +
        "max-md:group-has-data-[panel=session]/sidebar-wrapper:basis-0 " +
        "max-md:group-has-data-[panel=session]/sidebar-wrapper:invisible " +
        "max-md:group-has-data-[panel=session]/sidebar-wrapper:pointer-events-none " +
        "max-md:group-has-data-[panel=session]/sidebar-wrapper:[transition:width_500ms_cubic-bezier(0.22,1,0.36,1),flex-basis_500ms_cubic-bezier(0.22,1,0.36,1),opacity_150ms_ease-out,visibility_0s_linear_500ms] " +
        "motion-reduce:transition-none! xl:my-2" +
        " [view-transition-name:secondary-sidebar]"
      }
      data-panel="list"
      data-slot="secondary-sidebar"
    >
      <SecondarySidebarHeader activeItem={activeItem} />

      {sessions.length === 0 && (
        <div
          className="flex w-(--secondary-sidebar-content-width) min-h-0 min-w-0 flex-1 items-center justify-center p-4"
          data-slot="secondary-empty-state"
        >
          <p className="text-sm leading-5 font-medium text-muted-foreground">
            暂无会话
          </p>
        </div>
      )}

      {sessions.length > 0 && (
        <SessionList
          onSessionAction={onSessionAction}
          onOpenSession={onOpenSession}
          selectedId={selectedId}
          sessions={sessions}
        />
      )}

      <SecondarySidebarFooter activeItem={activeItem} />
    </aside>
  );
}
