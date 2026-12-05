
import { useEffect, useRef, useState } from "react"

import type { SessionCollectionAction } from "@/features/chat/sessions/session-collection"
import type { ChatSession } from "@/features/chat/sessions/session-types"

import SessionRow from "./session-row/session-row"

type SessionListProps = {
  onSessionAction: (id: string, action: SessionCollectionAction) => void
  sessions: ChatSession[]
}

export default function SessionList({
  onSessionAction,
  sessions,
}: SessionListProps) {
  const openRowRef = useRef<HTMLDivElement>(null)
  const [openSessionId, setOpenSessionId] = useState<string | null>(null)

  useEffect(() => {
    if (!openSessionId) {
      return
    }

    const handlePointerDown = (event: PointerEvent) => {
      const openRow = openRowRef.current

      if (!openRow?.contains(event.target as Node)) {
        setOpenSessionId(null)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenSessionId(null)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [openSessionId])

  useEffect(() => {
    if (
      openSessionId &&
      !sessions.some((session) => session.id === openSessionId)
    ) {
      setOpenSessionId(null)
    }
  }, [openSessionId, sessions])

  const handleSessionAction = (
    id: string,
    action: SessionCollectionAction
  ) => {
    if (action.type === "delete" && openSessionId === id) {
      setOpenSessionId(null)
    }

    onSessionAction(id, action)
  }

  return (
    <div
      className="list flex min-h-0 min-w-0 flex-1 flex-col overflow-auto overscroll-contain bg-sidebar scrollbar-none overflow-x-hidden"
      data-slot="session-list-scroll"
    >
      <ul className="flex w-full min-w-0 flex-col">
        {sessions.map((session) => (
          <li
            key={session.id}
            className="w-(--secondary-sidebar-content-width) before:block before:mx-4.5 before:h-px before:bg-sidebar-accent before:content-[''] first:before:hidden"
          >
            <SessionRow
              onOpenChange={setOpenSessionId}
              onSessionAction={handleSessionAction}
              open={openSessionId === session.id}
              rowRef={openSessionId === session.id ? openRowRef : undefined}
              session={session}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
