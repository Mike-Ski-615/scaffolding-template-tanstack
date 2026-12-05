
import { Archive, Pencil, Pin, Trash2 } from "lucide-react"

import type { SessionCollectionAction } from "@/features/chat/sessions/session-collection"
import type { ChatSession } from "@/features/chat/sessions/session-types"

import { SessionSwipeActions } from "../session-swipe-parts"
import SessionActionButton from "./session-row-action-button"
import { sessionActionStyles } from "./session-row-styles"

type SessionRowActionsProps = {
  endActionsId: string
  onAction: (action: SessionCollectionAction) => void
  session: ChatSession
  startActionsId: string
}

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
          className={sessionActionStyles.rename}
          icon={Pencil}
          label={`重命名${session.name}`}
          onActivate={() => onAction({ type: "rename", name: "" })}
        />
        <SessionActionButton
          className={sessionActionStyles.archive}
          icon={Archive}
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
          className={sessionActionStyles.pin}
          icon={Pin}
          label={`${session.flagged ? "取消置顶" : "置顶"}${session.name}`}
          onActivate={() => onAction({ type: "toggle-pin" })}
        />
        <SessionActionButton
          className={sessionActionStyles.delete}
          icon={Trash2}
          label={`删除${session.name}的会话`}
          onActivate={() => onAction({ type: "delete" })}
        />
      </SessionSwipeActions>
    </>
  )
}
