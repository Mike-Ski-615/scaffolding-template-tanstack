import { useSyncExternalStore } from "react"

import type { SessionStore } from "./session-collection"

export function useSessionStore(store: SessionStore) {
  const sessions = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getSnapshot
  )

  return {
    applySessionAction: store.applySessionAction,
    sessions,
  }
}
