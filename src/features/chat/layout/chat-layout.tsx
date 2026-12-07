import type { ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";

import type {
  SessionCollectionAction,
  SessionStore,
} from "#/features/chat/sessions/session-collection";
import type { ChatSession } from "#/features/chat/sessions/session-types";
import { useSessionStore } from "#/features/chat/sessions/use-session-store";

import MainContent from "./main-content/main-content";
import PrimarySidebar from "./primary-sidebar/primary-sidebar";
import SecondarySidebar from "./secondary-sidebar/secondary-sidebar";
import SecondarySidebarHandle from "./secondary-sidebar/secondary-sidebar-handle";
import { SecondarySidebarLayout } from "./secondary-sidebar/secondary-sidebar-parts";
import { SecondarySidebarProvider } from "./secondary-sidebar/secondary-sidebar-provider";
import { useSecondarySidebarController } from "./secondary-sidebar/use-secondary-sidebar-controller";

export function ChatLayout({
  children,
  sessionStore,
}: {
  children: ReactNode;
  sessionStore: SessionStore;
}) {
  const { applySessionAction, sessions } = useSessionStore(sessionStore);

  return (
    <SecondarySidebarProvider>
      <ChatLayoutContent
        onSessionAction={applySessionAction}
        sessions={sessions}
      >
        {children}
      </ChatLayoutContent>
    </SecondarySidebarProvider>
  );
}

function ChatLayoutContent({
  children,
  onSessionAction,
  sessions,
}: {
  children: ReactNode;
  onSessionAction: (id: string, action: SessionCollectionAction) => void;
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
        "group/sidebar-wrapper relative flex h-dvh min-h-0 w-full flex-row overflow-hidden bg-sidebar"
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
