
import { useState } from "react"

import type { SessionCollectionAction } from "#/features/chat/sessions/session-collection"
import type { ChatSession } from "#/features/chat/sessions/session-types"

import {
  SessionSwipeContent,
  SessionSwipeRow,
} from "../session-swipe-parts"
import DeleteSessionDialog from "./delete-session-dialog"
import RenameSessionDialog from "./rename-session-dialog"
import SessionRowActions from "./session-row-actions"
import SessionContent from "./session-row-content"

type SessionRowProps = {
  onSessionAction: (id: string, action: SessionCollectionAction) => void
  session: ChatSession
}

export default function SessionRow({
  onSessionAction,
  session,
}: SessionRowProps) {
  const [renameOpen, setRenameOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const startActionsId = `${session.id}-start-actions`
  const endActionsId = `${session.id}-end-actions`

  const handleAction = (
    action: SessionCollectionAction,
    close: () => boolean
  ) => {
    if (action.type === "rename") {
      setRenameOpen(true)
      close()
      return
    }

    if (action.type === "delete") {
      setDeleteOpen(true)
      close()
      return
    }

    onSessionAction(session.id, action)
    close()
  }

  return (
    <SessionSwipeRow
      value={session.id}
      className="relative h-19 w-full overflow-clip bg-sidebar"
    >
      {({ close, openSide }) => (
        <>
          <SessionSwipeContent
            value={session.id}
            className="relative z-10 flex w-full items-center justify-center bg-sidebar transition-transform duration-300 ease-out data-swiping:transition-none motion-reduce:transition-none"
          >
            <SessionContent
              active={openSide !== null}
              controlsId={
                openSide === "end" ? endActionsId : startActionsId
              }
              session={session}
            />
          </SessionSwipeContent>

          <SessionRowActions
            endActionsId={endActionsId}
            onAction={(action) => handleAction(action, close)}
            session={session}
            startActionsId={startActionsId}
          />

          <RenameSessionDialog
            open={renameOpen}
            onOpenChange={setRenameOpen}
            onRename={(name) =>
              onSessionAction(session.id, { type: "rename", name })
            }
            session={session}
          />
          <DeleteSessionDialog
            name={session.name}
            onConfirm={() =>
              onSessionAction(session.id, { type: "delete" })
            }
            onOpenChange={setDeleteOpen}
            open={deleteOpen}
          />
        </>
      )}
    </SessionSwipeRow>
  )
}
