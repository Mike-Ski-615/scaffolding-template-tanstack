import type { SessionCollectionAction } from "#/features/chat/sessions/session-action-types";
import type { ChatSession } from "#/features/chat/sessions/session-types";
import { cn } from "cn";

import SessionRow from "./session-row/session-row";
import { SessionSwipeList } from "./session-swipe-parts";

type SessionListProps = {
  isSessionPending: (id: string) => boolean;
  onSessionAction: (
    id: string,
    action: SessionCollectionAction,
  ) => Promise<boolean>;
  onOpenSession: (id: string) => void;
  sessions: ChatSession[];
  className?: string;
};

export default function SessionList({
  isSessionPending,
  onSessionAction,
  onOpenSession,
  sessions,
  className,
}: SessionListProps) {
  return (
    <div
      className={cn(
        "list flex min-h-0 min-w-0 flex-1 flex-col overflow-auto overscroll-contain",
        className ??
          "w-(--secondary-sidebar-content-width) bg-sidebar px-2 scrollbar-none overflow-x-hidden",
      )}
      data-slot="session-list-scroll"
    >
      <SessionSwipeList
        aria-label="会话列表"
        className="flex w-full min-w-0 flex-col gap-1"
        onOpenSession={onOpenSession}
      >
        {sessions.map((session) => (
          <SessionRow
            key={session.id}
            pending={isSessionPending(session.id)}
            onSessionAction={onSessionAction}
            session={session}
          />
        ))}
      </SessionSwipeList>
    </div>
  );
}
