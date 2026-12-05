
import { type PanInfo } from "motion/react"
import { useCallback, useRef } from "react"

import {
  clampSecondaryWidth,
  SECONDARY_SIDEBAR_SNAP_THRESHOLD_PX,
} from "./secondary-sidebar-config"
import { useSecondarySidebarContext } from "./secondary-sidebar-provider"

type DragOrigin = {
  open: boolean
  offsetX: number
  width: number
}

function getDraggedWidth(origin: DragOrigin, offsetX: number) {
  return clampSecondaryWidth(origin.width + offsetX - origin.offsetX)
}

function getReleaseOpen(width: number) {
  return width > SECONDARY_SIDEBAR_SNAP_THRESHOLD_PX
}

export function useSecondarySidebarController() {
  const { open, setOpen, width } = useSecondarySidebarContext()
  const dragOrigin = useRef<DragOrigin | null>(null)

  const beginDrag = useCallback(
    (_event: PointerEvent, info: PanInfo) => {
      width.stop()
      dragOrigin.current = {
        open,
        offsetX: info.offset.x,
        width: width.get(),
      }
    },
    [open, width]
  )

  const updateDrag = useCallback(
    (_event: PointerEvent, info: PanInfo) => {
      const origin = dragOrigin.current

      if (!origin) {
        return
      }

      width.set(getDraggedWidth(origin, info.offset.x))
    },
    [width]
  )

  const endDrag = useCallback(
    (event: PointerEvent) => {
      const origin = dragOrigin.current

      if (!origin) {
        return
      }

      dragOrigin.current = null

      if (event.type === "pointercancel") {
        setOpen(origin.open)
        return
      }

      setOpen(getReleaseOpen(width.get()))
    },
    [setOpen, width]
  )

  const openSidebar = useCallback(() => {
    setOpen(true)
  }, [setOpen])

  const toggleSidebar = useCallback(() => {
    setOpen((currentOpen) => !currentOpen)
  }, [setOpen])

  return {
    beginDrag,
    endDrag,
    open,
    openSidebar,
    toggleSidebar,
    updateDrag,
    width,
  }
}
