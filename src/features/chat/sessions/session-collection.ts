
import { useCallback, useReducer } from "react"

import type { ChatSession } from "./session-types"

export type SessionCollectionAction =
  | { type: "archive" }
  | { type: "delete" }
  | { name: string; type: "rename" }
  | { type: "toggle-pin" }

type SessionCollectionEvent = {
  action: SessionCollectionAction
  sessionId: string
}

function sessionCollectionReducer(
  sessions: ChatSession[],
  event: SessionCollectionEvent
) {
  const { action } = event

  if (action.type === "delete") {
    return sessions.filter((session) => session.id !== event.sessionId)
  }

  return sessions.map((session) => {
    if (session.id !== event.sessionId) {
      return session
    }

    switch (action.type) {
      case "archive":
        return { ...session, archived: !session.archived }
      case "rename":
        return { ...session, name: action.name.trim() }
      case "toggle-pin":
        return { ...session, flagged: !session.flagged }
      default: {
        const exhaustiveAction: never = action
        return exhaustiveAction
      }
    }
  })
}

export function useSessionCollection(initialSessions: ChatSession[]) {
  const [sessions, dispatch] = useReducer(
    sessionCollectionReducer,
    initialSessions
  )
  const applySessionAction = useCallback(
    (sessionId: string, action: SessionCollectionAction) => {
      dispatch({ action, sessionId })
    },
    []
  )

  return { applySessionAction, sessions }
}
