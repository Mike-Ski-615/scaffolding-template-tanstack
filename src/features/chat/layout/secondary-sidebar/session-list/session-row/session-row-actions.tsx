
import { Archive, Pencil, Pin, Trash2 } from "lucide-react"

import type { SessionCollectionAction } from "@/features/chat/sessions/session-collection"

import SessionActionButton from "./session-row-action-button"
import { sessionActionStyles } from "./session-row-styles"
import type { SessionActionDirection } from "./session-row-types"

type SessionRowActionsProps = {
  archived: boolean
  firstActionVisible: boolean
  onAction: (action: SessionCollectionAction) => void
  onActionFocus: (direction: SessionActionDirection) => void
  pinned: boolean
  secondActionVisible: boolean
}

export default function SessionRowActions({
  archived,
  firstActionVisible,
  onAction,
  onActionFocus,
  pinned,
  secondActionVisible,
}: SessionRowActionsProps) {
  return (
    <>
      <div
        className="absolute top-1/2 right-[calc(100%+8px)] flex -translate-y-1/2 items-center gap-3"
        data-slot="session-left-actions"
      >
        <SessionActionButton
          className={sessionActionStyles.rename}
          icon={Pencil}
          label="重命名"
          onActivate={() => onAction({ type: "rename", name: "" })}
          onFocus={() => onActionFocus(1)}
          visible={secondActionVisible}
        />
        <SessionActionButton
          className={sessionActionStyles.archive}
          icon={Archive}
          label={archived ? "取消归档" : "归档"}
          onActivate={() => onAction({ type: "archive" })}
          onFocus={() => onActionFocus(1)}
          visible={firstActionVisible}
        />
      </div>

      <div
        className="absolute top-1/2 left-[calc(100%+8px)] flex -translate-y-1/2 items-center gap-3"
        data-slot="session-right-actions"
      >
        <SessionActionButton
          className={sessionActionStyles.pin}
          icon={Pin}
          label={pinned ? "取消置顶" : "置顶"}
          onActivate={() => onAction({ type: "toggle-pin" })}
          onFocus={() => onActionFocus(-1)}
          visible={firstActionVisible}
        />
        <SessionActionButton
          agentConfirm="删除当前会话"
          className={sessionActionStyles.delete}
          icon={Trash2}
          label="删除会话"
          onActivate={() => onAction({ type: "delete" })}
          onFocus={() => onActionFocus(-1)}
          visible={secondActionVisible}
        />
      </div>
    </>
  )
}
