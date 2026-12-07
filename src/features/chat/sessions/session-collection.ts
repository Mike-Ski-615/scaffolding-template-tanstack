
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

export type SessionStore = {
  applySessionAction: (sessionId: string, action: SessionCollectionAction) => void
  getSession: (id: string) => ChatSession | undefined
  getSnapshot: () => ChatSession[]
  subscribe: (listener: () => void) => () => void
}

export function createSessionStore(
  initialSessions: ChatSession[]
): SessionStore {
  let sessions = initialSessions
  const listeners = new Set<() => void>()

  const emit = () => {
    for (const listener of listeners) {
      listener()
    }
  }

  return {
    applySessionAction: (sessionId, action) => {
      sessions = sessionCollectionReducer(sessions, { action, sessionId })
      emit()
    },
    getSession: (id) => sessions.find((session) => session.id === id),
    getSnapshot: () => sessions,
    subscribe: (listener) => {
      listeners.add(listener)

      return () => {
        listeners.delete(listener)
      }
    },
  }
}
