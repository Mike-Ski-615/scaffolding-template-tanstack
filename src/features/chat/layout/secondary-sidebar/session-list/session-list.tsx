import type { SessionCollectionAction } from "#/features/chat/sessions/session-collection";
import type { ChatSession } from "#/features/chat/sessions/session-types";

import SessionRow from "./session-row/session-row";
import { SessionSwipeList } from "./session-swipe-parts";

type SessionListProps = {
  onSessionAction: (id: string, action: SessionCollectionAction) => void;
  onOpenSession: (id: string) => void;
  selectedId?: string;
  sessions: ChatSession[];
};

export default function SessionList({
  onSessionAction,
  onOpenSession,
  selectedId,
  sessions,
}: SessionListProps) {
  return (
    <div
      className="list flex w-(--secondary-sidebar-content-width) min-h-0 min-w-0 flex-1 flex-col overflow-auto overscroll-contain bg-sidebar px-2 scrollbar-none overflow-x-hidden"
      data-slot="session-list-scroll"
    >
      <SessionSwipeList
        aria-label="会话列表"
        className="flex w-full min-w-0 flex-col"
        onOpenSession={onOpenSession}
      >
        {sessions.map((session) => (
          <SessionRow
            key={session.id}
            onSessionAction={onSessionAction}
            selected={session.id === selectedId}
            session={session}
          />
        ))}
      </SessionSwipeList>
    </div>
  );
}
