
import { Archive, ChevronRight, Clock3, Pin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { Button } from "@ui-sdk/react/button";
import type { ChatSession } from "@/features/chat/sessions/session-types";
import { SESSION_ROW_HEIGHT_PX } from "../../secondary-sidebar-config";
import UserAvatar from "#/components/auth/user-avatar";
import { cn } from "cn";

import { sessionStatusStyles } from "./session-row-styles";

const AVATAR_DATE = new Date(0);

type SessionContentProps = {
  active: boolean;
  onClick: () => void;
  session: ChatSession;
};

export default function SessionContent({
  active,
  onClick,
  session,
}: SessionContentProps) {
  return (
    <Button
      aria-expanded={active}
      className="relative z-10 shrink-0"
      onClick={onClick}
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
            email: session.email,
            emailVerified: false,
            image: null,
            createdAt: AVATAR_DATE,
            updatedAt: AVATAR_DATE,
          }}
        />

        <AnimatePresence initial={false}>
          {session.unread ? (
            <motion.span
              animate={{ opacity: 1, scale: 1 }}
              aria-label="未读"
              className={cn(
                "absolute -right-0.5 -bottom-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
                sessionStatusStyles.unread,
              )}
              exit={{ opacity: 0, scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.95 }}
              key="unread"
              transition={{ type: "spring", duration: 0.3, bounce: 0 }}
            >
              <span className="size-2.5 rounded-full bg-white" />
            </motion.span>
          ) : null}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {session.reminder ? (
            <motion.span
              animate={{ opacity: 1, scale: 1 }}
              aria-label="已设置提醒"
              className={cn(
                "absolute -bottom-0.5 -left-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
                sessionStatusStyles.reminder,
              )}
              exit={{ opacity: 0, scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.95 }}
              key="reminder"
              transition={{ type: "spring", duration: 0.3, bounce: 0 }}
            >
              <Clock3 aria-hidden="true" className="size-2.5" />
            </motion.span>
          ) : null}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {session.flagged ? (
            <motion.span
              animate={{ opacity: 1, scale: 1 }}
              aria-label="已置顶"
              className={cn(
                "absolute -top-0.5 -left-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
                sessionStatusStyles.pinned,
              )}
              exit={{ opacity: 0, scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.95 }}
              key="pinned"
              transition={{ type: "spring", duration: 0.3, bounce: 0 }}
            >
              <Pin aria-hidden="true" className="size-2.5" />
            </motion.span>
          ) : null}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {session.archived ? (
            <motion.span
              animate={{ opacity: 1, scale: 1 }}
              aria-label="已归档"
              className={cn(
                "absolute -top-0.5 -right-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
                sessionStatusStyles.archived,
              )}
              exit={{ opacity: 0, scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.95 }}
              key="archived"
              transition={{ type: "spring", duration: 0.3, bounce: 0 }}
            >
              <Archive aria-hidden="true" className="size-2.5" />
            </motion.span>
          ) : null}
        </AnimatePresence>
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
