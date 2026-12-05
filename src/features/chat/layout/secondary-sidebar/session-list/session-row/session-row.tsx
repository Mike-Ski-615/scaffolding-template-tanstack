
import { motion } from "motion/react"
import { useState, type Ref } from "react"

import type { ChatSession } from "@/features/chat/sessions/session-types"
import {
  SESSION_DRAG_ELASTIC,
  SESSION_ROW_HEIGHT_PX,
  SESSION_SNAP_POINT_PX,
} from "../../secondary-sidebar-config"
import type { SessionCollectionAction } from "@/features/chat/sessions/session-collection"

import RenameSessionDialog from "./rename-session-dialog"
import DeleteSessionDialog from "./delete-session-dialog"
import SessionRowActions from "./session-row-actions"
import SessionContent from "./session-row-content"
import { useSessionRowInteraction } from "./use-session-row-interaction"

type SessionRowProps = {
  onOpenChange: (id: string | null) => void
  onSessionAction: (id: string, action: SessionCollectionAction) => void
  open: boolean
  rowRef?: Ref<HTMLDivElement>
  session: ChatSession
}

export default function SessionRow({
  onOpenChange,
  onSessionAction,
  open,
  rowRef,
  session,
}: SessionRowProps) {
  const {
    actionStage,
    active,
    beginDrag,
    endDrag,
    handleContentClick,
    openFromAction,
    x,
  } = useSessionRowInteraction({
    onOpenChange,
    open,
    sessionId: session.id,
  })
  const [renameOpen, setRenameOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  const handleAction = (action: SessionCollectionAction) => {
    if (action.type === "rename") {
      onOpenChange(null)
      setRenameOpen(true)
      return
    }

    if (action.type === "delete") {
      onOpenChange(null)
      setDeleteOpen(true)
      return
    }

    onSessionAction(session.id, action)
    onOpenChange(null)
  }

  return (
    <div
      className="relative w-(--secondary-sidebar-content-width) overflow-clip rounded-2xl transition-[background-color] duration-fast ease-out"
      data-open={open}
      ref={rowRef}
      style={{
        height: SESSION_ROW_HEIGHT_PX,
      }}
    >
      <motion.div
        className="relative flex w-(--secondary-sidebar-content-width) cursor-grab items-center justify-center active:cursor-grabbing"
        drag="x"
        dragConstraints={{
          left: -SESSION_SNAP_POINT_PX,
          right: SESSION_SNAP_POINT_PX,
        }}
        dragElastic={SESSION_DRAG_ELASTIC}
        dragMomentum={false}
        onDragEnd={endDrag}
        onDragStart={beginDrag}
        style={{
          height: SESSION_ROW_HEIGHT_PX,
          touchAction: "pan-y",
          x,
        }}
      >
        <SessionContent
          active={active}
          onClick={handleContentClick}
          session={session}
        />

        <SessionRowActions
          archived={session.archived}
          firstActionVisible={actionStage >= 1}
          onAction={handleAction}
          onActionFocus={openFromAction}
          pinned={session.flagged}
          secondActionVisible={actionStage >= 2}
        />
      </motion.div>

      <RenameSessionDialog
        open={renameOpen}
        onOpenChange={setRenameOpen}
        onRename={(name) => onSessionAction(session.id, { type: "rename", name })}
        session={session}
      />
      <DeleteSessionDialog
        name={session.name}
        onConfirm={() => onSessionAction(session.id, { type: "delete" })}
        onOpenChange={setDeleteOpen}
        open={deleteOpen}
      />
    </div>
  )
}
