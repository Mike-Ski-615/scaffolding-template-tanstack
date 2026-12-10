import { useSuspenseQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import type { ReactNode } from "react";

import type { SessionCollectionAction } from "#/features/chat/sessions/session-action-types";
import type { ChatSession } from "#/features/chat/sessions/session-types";
import { conversationsQueryOptions } from "#/features/chat/sessions/session.queries";
import { useConversationMutations } from "#/features/chat/sessions/use-conversation-mutations";

import MainContent from "./main-content/main-content";
import PrimarySidebar from "./primary-sidebar/primary-sidebar";
import SecondarySidebar from "./secondary-sidebar/secondary-sidebar";
import SecondarySidebarHandle from "./secondary-sidebar/secondary-sidebar-handle";
import { SecondarySidebarLayout } from "./secondary-sidebar/secondary-sidebar-parts";
import { SecondarySidebarProvider } from "./secondary-sidebar/secondary-sidebar-provider";
import { useSecondarySidebarController } from "./secondary-sidebar/use-secondary-sidebar-controller";

export function ChatLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { data: sessions } = useSuspenseQuery(conversationsQueryOptions);
  const { isSessionPending, runSessionAction } = useConversationMutations();
  const activeSessions = sessions.filter((session) => !session.archived);

  return (
    <SecondarySidebarProvider>
      <ChatLayoutContent
        isSessionPending={isSessionPending}
        onSessionAction={runSessionAction}
        sessions={activeSessions}
      >
        {children}
      </ChatLayoutContent>
    </SecondarySidebarProvider>
  );
}

function ChatLayoutContent({
  children,
  isSessionPending,
  onSessionAction,
  sessions,
}: {
  children: ReactNode;
  isSessionPending: (id: string) => boolean;
  onSessionAction: (
    id: string,
    action: SessionCollectionAction,
  ) => Promise<boolean>;
  sessions: ChatSession[];
}) {
  const { setWidth, width } = useSecondarySidebarController();
  const navigate = useNavigate();

  const openSession = (id: string) => {
    void navigate({
      to: "/sessions/$id",
      params: { id },
    });
  };

  return (
    <div
      className={
        "group/sidebar-wrapper relative flex h-dvh max-h-dvh min-h-0 w-full max-w-full flex-row overflow-hidden bg-sidebar pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)] pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)]"
      }
      data-has-sessions={sessions.length > 0 ? "true" : "false"}
      data-slot="sidebar-wrapper"
    >
      <PrimarySidebar />

      <SecondarySidebarLayout
        aria-label="二级侧边栏与主内容"
        width={width}
        onWidthChange={(nextWidth) => setWidth(nextWidth)}
        className="group/secondary-sidebar-layout flex min-h-0 min-w-0 flex-1 overflow-clip"
      >
        <SecondarySidebar
          isSessionPending={isSessionPending}
          onSessionAction={onSessionAction}
          onOpenSession={openSession}
          sessions={sessions}
        />

        <SecondarySidebarHandle />

        <MainContent>{children}</MainContent>
      </SecondarySidebarLayout>
    </div>
  );
}
