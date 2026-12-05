
import {
  animate,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
} from "motion/react"
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"

import { SECONDARY_SIDEBAR_MAX_WIDTH_PX } from "./secondary-sidebar-config"

const SIDEBAR_SPRING_CONFIG = {
  type: "spring",
  stiffness: 500,
  damping: 38,
} as const

type SecondarySidebarContextValue = {
  open: boolean
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void
  width: MotionValue<number>
}

const SecondarySidebarContext =
  createContext<SecondarySidebarContextValue | null>(null)

export function SecondarySidebarProvider({
  children,
}: {
  children: ReactNode
}) {
  const reduceMotion = useReducedMotion()
  const width = useMotionValue(SECONDARY_SIDEBAR_MAX_WIDTH_PX)
  const [open, setOpenState] = useState(true)
  const openRef = useRef(true)

  const setOpen = useCallback(
    (value: boolean | ((open: boolean) => boolean)) => {
      const next =
        typeof value === "function" ? value(openRef.current) : value

      openRef.current = next
      setOpenState(next)
      const nextWidth = next ? SECONDARY_SIDEBAR_MAX_WIDTH_PX : 0

      if (reduceMotion) {
        width.set(nextWidth)
      } else {
        animate(width, nextWidth, {
          ...SIDEBAR_SPRING_CONFIG,
          velocity: 0,
        })
      }
    },
    [reduceMotion, width]
  )

  const value = useMemo(
    () => ({
      open,
      setOpen,
      width,
    }),
    [open, setOpen, width]
  )

  return (
    <SecondarySidebarContext.Provider value={value}>
      {children}
    </SecondarySidebarContext.Provider>
  )
}

export function useSecondarySidebarContext() {
  const context = useContext(SecondarySidebarContext)

  if (!context) {
    throw new Error("useSecondarySidebarContext 必须在二级侧栏 Provider 内使用。")
  }

  return context
}
