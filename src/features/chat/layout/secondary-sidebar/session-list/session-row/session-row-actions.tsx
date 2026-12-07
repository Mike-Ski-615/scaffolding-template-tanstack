import { Archive, Pencil, Pin, Trash2 } from "lucide-react";

import type { SessionCollectionAction } from "#/features/chat/sessions/session-action-types";
import type { ChatSession } from "#/features/chat/sessions/session-types";

import { SessionSwipeActions } from "../session-swipe-parts";
import SessionActionButton from "./session-row-action-button";

type SessionRowActionsProps = {
  endActionsId: string;
  onAction: (action: SessionCollectionAction) => void;
  pending: boolean;
  session: ChatSession;
  startActionsId: string;
};

export default function SessionRowActions({
  endActionsId,
  onAction,
  pending,
  session,
  startActionsId,
}: SessionRowActionsProps) {
  return (
    <>
      <SessionSwipeActions
        className="absolute inset-y-0 start-0 end-auto z-0 flex w-fit items-center gap-3 pe-3"
        id={startActionsId}
        row={session.id}
        side="start"
      >
        <SessionActionButton
          disabled={pending}
          icon={Pencil}
          intent="rename"
          label={`重命名${session.title}`}
          onActivate={() => onAction({ type: "rename", name: "" })}
        />
        <SessionActionButton
          disabled={pending}
          icon={Archive}
          intent="archive"
          label={`${session.archived ? "取消归档" : "归档"}${session.title}`}
          onActivate={() =>
            onAction({ archived: !session.archived, type: "archive" })
          }
        />
      </SessionSwipeActions>

      <SessionSwipeActions
        className="absolute inset-y-0 end-0 start-auto z-0 flex w-fit items-center gap-3 ps-3"
        id={endActionsId}
        row={session.id}
        side="end"
      >
        <SessionActionButton
          disabled={pending}
          icon={Pin}
          intent="pin"
          label={`${session.pinned ? "取消置顶" : "置顶"}${session.title}`}
          onActivate={() =>
            onAction({ pinned: !session.pinned, type: "toggle-pin" })
          }
        />
        <SessionActionButton
          disabled={pending}
          icon={Trash2}
          intent="delete"
          label={`删除${session.title}的会话`}
          onActivate={() => onAction({ type: "delete" })}
        />
      </SessionSwipeActions>
    </>
  );
}
