import { Archive, Pencil, Pin, Trash2 } from "lucide-react";

import type { SessionCollectionAction } from "#/features/chat/sessions/session-collection";
import type { ChatSession } from "#/features/chat/sessions/session-types";

import { SessionSwipeActions } from "../session-swipe-parts";
import SessionActionButton from "./session-row-action-button";

type SessionRowActionsProps = {
  endActionsId: string;
  onAction: (action: SessionCollectionAction) => void;
  session: ChatSession;
  startActionsId: string;
};

export default function SessionRowActions({
  endActionsId,
  onAction,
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
          icon={Pencil}
          intent="rename"
          label={`重命名${session.name}`}
          onActivate={() => onAction({ type: "rename", name: "" })}
        />
        <SessionActionButton
          icon={Archive}
          intent="archive"
          label={`${session.archived ? "取消归档" : "归档"}${session.name}`}
          onActivate={() => onAction({ type: "archive" })}
        />
      </SessionSwipeActions>

      <SessionSwipeActions
        className="absolute inset-y-0 end-0 start-auto z-0 flex w-fit items-center gap-3 ps-3"
        id={endActionsId}
        row={session.id}
        side="end"
      >
        <SessionActionButton
          icon={Pin}
          intent="pin"
          label={`${session.flagged ? "取消置顶" : "置顶"}${session.name}`}
          onActivate={() => onAction({ type: "toggle-pin" })}
        />
        <SessionActionButton
          icon={Trash2}
          intent="delete"
          label={`删除${session.name}的会话`}
          onActivate={() => onAction({ type: "delete" })}
        />
      </SessionSwipeActions>
    </>
  );
}
