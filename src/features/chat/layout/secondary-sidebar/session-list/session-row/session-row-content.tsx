
import { Archive, ChevronRight, Clock3, Pin } from "lucide-react";

import UserAvatar from "#/components/auth/user-avatar";
import type { ChatSession } from "@/features/chat/sessions/session-types";
import { Button } from "@ui-sdk/react/button";
import { cn } from "cn";
import { SESSION_ROW_HEIGHT_PX } from "../../secondary-sidebar-config";

type SessionContentProps = {
  active: boolean;
  controlsId: string;
  session: ChatSession;
};

export default function SessionContent({
  active,
  controlsId,
  session,
}: SessionContentProps) {
  return (
    <Button
      aria-controls={controlsId}
      aria-expanded={active}
      aria-label={`${session.name}的会话`}
      className="relative z-10 w-full gap-4"
      data-block
      data-press="none"
      data-shape="square"
      data-variant="ghost"
      style={{
        height: SESSION_ROW_HEIGHT_PX,
      }}
    >
      <span className="relative size-10 shrink-0">
        <UserAvatar
          aria-hidden="true"
          user={{
            id: session.id,
            name: session.name,
            image: null,
          }}
          className="size-10"
        />

        {session.unread && (
          <span
            aria-label="未读"
            className={cn(
              "absolute -right-0.5 -bottom-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
              "bg-blue-500",
            )}
          >
            <span className="size-2.5 rounded-full bg-white" />
          </span>
        )}

        {session.reminder && (
          <span
            aria-label="已设置提醒"
            className={cn(
              "absolute -bottom-0.5 -left-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
              "bg-purple-500 text-white",
            )}
          >
            <Clock3 aria-hidden="true" className="size-2.5" />
          </span>
        )}

        {session.flagged && (
          <span
            aria-label="已置顶"
            className={cn(
              "absolute -top-0.5 -left-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
              "bg-orange-500 text-orange-950",
            )}
          >
            <Pin aria-hidden="true" className="size-2.5" />
          </span>
        )}

        {session.archived && (
          <span
            aria-label="已归档"
            className={cn(
              "absolute -top-0.5 -right-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
              "bg-slate-500 text-white",
            )}
          >
            <Archive aria-hidden="true" className="size-2.5" />
          </span>
        )}
      </span>

      <span className="flex min-w-0 flex-1 flex-col items-start justify-center">
        <span className="flex h-5 w-full items-center">
          <span
            className="min-w-0 flex-1 truncate text-start text-sm leading-5 font-semibold text-foreground"
            title={session.name}
          >
            {session.name}
          </span>
          <span className="shrink-0 text-sm leading-5 font-medium text-muted-foreground">
            {session.date}
          </span>
          <ChevronRight
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
        </span>
        <span
          className="h-5 w-full truncate text-start text-sm leading-5 font-medium text-foreground"
          title={session.subject}
        >
          {session.subject}
        </span>
        <span
          className="h-5 w-full truncate text-start text-sm leading-5 font-medium text-muted-foreground"
          title={session.teaser}
        >
          {session.teaser}
        </span>
      </span>
    </Button>
  );
}
