
import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type PanInfo,
} from "motion/react"
import { useCallback, useEffect, useReducer, useRef } from "react"

import {
  SESSION_FIRST_ACTION_THRESHOLD_PX,
  SESSION_POSITION_THRESHOLD_PX,
  SESSION_ROW_SPRING_CONFIG,
  SESSION_SECOND_ACTION_THRESHOLD_PX,
  SESSION_SNAP_POINT_PX,
} from "../../secondary-sidebar-config"

import type { SessionActionDirection, SessionActionStage } from "./session-row-types"

type SessionRowInteractionState = {
  actionStage: SessionActionStage
  dragging: boolean
}

type SessionRowInteractionEvent =
  | { type: "drag-start" }
  | { type: "drag-end" }
  | { actionStage: SessionActionStage; type: "action-stage-change" }

type UseSessionRowInteractionOptions = {
  open: boolean
  onOpenChange: (id: string | null) => void
  sessionId: string
}

const INITIAL_INTERACTION_STATE: SessionRowInteractionState = {
  actionStage: 0,
  dragging: false,
}

function sessionRowInteractionReducer(
  state: SessionRowInteractionState,
  event: SessionRowInteractionEvent
): SessionRowInteractionState {
  switch (event.type) {
    case "drag-start":
      return { ...state, dragging: true }
    case "drag-end":
      return { ...state, dragging: false }
    case "action-stage-change":
      return { ...state, actionStage: event.actionStage }
  }
}

function getActionStage(distance: number): SessionActionStage {
  if (distance > SESSION_SECOND_ACTION_THRESHOLD_PX) {
    return 2
  }

  return distance > SESSION_FIRST_ACTION_THRESHOLD_PX ? 1 : 0
}

export function useSessionRowInteraction({
  open,
  onOpenChange,
  sessionId,
}: UseSessionRowInteractionOptions) {
  const x = useMotionValue(0)
  const reduceMotion = useReducedMotion()
  const actionStageRef = useRef<SessionActionStage>(0)
  const clickSuppressionTimeoutRef = useRef<number | null>(null)
  const suppressContentClickRef = useRef(false)
  const [state, dispatch] = useReducer(
    sessionRowInteractionReducer,
    INITIAL_INTERACTION_STATE
  )

  useMotionValueEvent(x, "change", (value) => {
    const actionStage = getActionStage(Math.abs(value))

    if (actionStage === actionStageRef.current) {
      return
    }

    actionStageRef.current = actionStage
    dispatch({ actionStage, type: "action-stage-change" })
  })

  useEffect(() => {
    if (!open) {
      animate(
        x,
        0,
        reduceMotion ? { duration: 0 } : SESSION_ROW_SPRING_CONFIG
      )
    }
  }, [open, reduceMotion, x])

  useEffect(
    () => () => {
      if (clickSuppressionTimeoutRef.current !== null) {
        window.clearTimeout(clickSuppressionTimeoutRef.current)
      }
    },
    []
  )

  const settleRow = useCallback(
    (nextX: number) => {
      animate(
        x,
        nextX,
        reduceMotion ? { duration: 0 } : SESSION_ROW_SPRING_CONFIG
      )
    },
    [reduceMotion, x]
  )

  const beginDrag = useCallback(() => {
    if (clickSuppressionTimeoutRef.current !== null) {
      window.clearTimeout(clickSuppressionTimeoutRef.current)
      clickSuppressionTimeoutRef.current = null
    }

    suppressContentClickRef.current = true
    dispatch({ type: "drag-start" })
  }, [])

  const endDrag = useCallback(
    (_event: PointerEvent, info: PanInfo) => {
      dispatch({ type: "drag-end" })

      if (clickSuppressionTimeoutRef.current !== null) {
        window.clearTimeout(clickSuppressionTimeoutRef.current)
      }

      clickSuppressionTimeoutRef.current = window.setTimeout(() => {
        suppressContentClickRef.current = false
        clickSuppressionTimeoutRef.current = null
      }, 0)

      const currentX = x.get()
      const shouldOpen =
        Math.abs(currentX) > SESSION_POSITION_THRESHOLD_PX ||
        Math.abs(info.velocity.x) > 500

      if (!shouldOpen) {
        onOpenChange(null)

        if (!open) {
          settleRow(0)
        }

        return
      }

      const direction: SessionActionDirection =
        currentX > 0 || (currentX === 0 && info.velocity.x > 0) ? 1 : -1

      settleRow(direction * SESSION_SNAP_POINT_PX)
      onOpenChange(sessionId)
    },
    [onOpenChange, open, sessionId, settleRow, x]
  )

  const openFromAction = useCallback(
    (direction: SessionActionDirection) => {
      settleRow(direction * SESSION_SNAP_POINT_PX)
      onOpenChange(sessionId)
    },
    [onOpenChange, sessionId, settleRow]
  )

  const handleContentClick = useCallback(() => {
    if (suppressContentClickRef.current) {
      suppressContentClickRef.current = false
      return
    }

    if (open) {
      onOpenChange(null)
    } else {
      openFromAction(-1)
    }
  }, [onOpenChange, open, openFromAction])

  return {
    actionStage: state.actionStage,
    active: open || state.dragging || state.actionStage > 0,
    beginDrag,
    endDrag,
    handleContentClick,
    openFromAction,
    x,
  }
}
