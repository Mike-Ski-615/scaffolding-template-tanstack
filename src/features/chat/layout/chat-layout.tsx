import type { ReactNode } from "react";
import { useMatchRoute, useNavigate, useParams } from "@tanstack/react-router";

import { chatNavigationItems } from "#/features/chat/navigation/navigation-fixtures";
import {
  useSessionCollection,
  type SessionCollectionAction,
} from "#/features/chat/sessions/session-collection";
import { sessionFixtures } from "#/features/chat/sessions/session-fixtures";
import type { ChatSession } from "#/features/chat/sessions/session-types";

import MainContent from "./main-content/main-content";
import PrimarySidebar from "./primary-sidebar/primary-sidebar";
import SecondarySidebar from "./secondary-sidebar/secondary-sidebar";
import SecondarySidebarHandle from "./secondary-sidebar/secondary-sidebar-handle";
import { SecondarySidebarLayout } from "./secondary-sidebar/secondary-sidebar-parts";
import { SecondarySidebarProvider } from "./secondary-sidebar/secondary-sidebar-provider";
import { useSecondarySidebarController } from "./secondary-sidebar/use-secondary-sidebar-controller";

export function ChatLayout({ children }: { children: ReactNode }) {
  const { applySessionAction, sessions } =
    useSessionCollection(sessionFixtures);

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
  const params = useParams({ strict: false });
  const matchRoute = useMatchRoute();
  const activeItem =
    chatNavigationItems
      .filter((item) => item.id !== "conversations")
      .find((item) => matchRoute({ to: item.to, fuzzy: true })) ??
    chatNavigationItems[0];
  const isSessionRoute = Boolean(
    params.id &&
    matchRoute({
      to: "/authenticated/session/$id",
      params: { id: params.id },
    }),
  );

  const openSession = (id: string) => {
    void navigate({
      to: "/authenticated/session/$id",
      params: { id },
      viewTransition: true,
    });
  };

  const openHome = () => {
    void navigate({
      to: "/authenticated",
      viewTransition: isSessionRoute,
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
      <PrimarySidebar
        activeItem={activeItem}
        onOpenHome={openHome}
        viewTransitionToHome={isSessionRoute}
      />

      <SecondarySidebarLayout
        aria-label="二级侧边栏与主内容"
        width={width}
        onWidthChange={(nextWidth) => setWidth(nextWidth)}
        className="group/secondary-sidebar-layout flex min-h-0 min-w-0 flex-1 overflow-clip"
      >
        <SecondarySidebar
          activeItem={activeItem}
          onSessionAction={onSessionAction}
          onOpenSession={openSession}
          selectedId={params.id}
          sessions={sessions}
        />

        <SecondarySidebarHandle />

        <MainContent>{children}</MainContent>
      </SecondarySidebarLayout>
    </div>
  );
}
