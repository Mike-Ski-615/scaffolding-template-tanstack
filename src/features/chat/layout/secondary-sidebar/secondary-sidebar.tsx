
import {
  motion,
  useTransform,
  useReducedMotion,
  type MotionStyle,
} from "motion/react"

import type { ChatNavItem } from "@/features/chat/navigation/navigation-types"
import { useSessionCollection } from "@/features/chat/sessions/session-collection"
import { sessionFixtures } from "@/features/chat/sessions/session-fixtures"

import {
  SECONDARY_SIDEBAR_BLUR_PX,
  SECONDARY_SIDEBAR_MAX_WIDTH_PX,
  SECONDARY_SIDEBAR_SHIFT_PX,
} from "./secondary-sidebar-config"
import SecondarySidebarFooter from "./footer/secondary-sidebar-footer"
import SecondarySidebarHeader from "./secondary-sidebar-header"
import SessionList from "./session-list/session-list"
import { useSecondarySidebarController } from "./use-secondary-sidebar-controller"

export type SecondarySidebarProps = {
  activeItem: ChatNavItem
  onSelect: (item: ChatNavItem) => void
}

export default function SecondarySidebar({
  activeItem,
  onSelect,
}: SecondarySidebarProps) {
  const { width } = useSecondarySidebarController()
  const reduceMotion = useReducedMotion()
  const { applySessionAction, sessions } = useSessionCollection(sessionFixtures)
  const filter = useTransform(
    width,
    [0, SECONDARY_SIDEBAR_MAX_WIDTH_PX],
    [`blur(${SECONDARY_SIDEBAR_BLUR_PX}px)`, "blur(0px)"],
    { clamp: true }
  )
  const x = useTransform(
    width,
    [0, SECONDARY_SIDEBAR_MAX_WIDTH_PX],
    [SECONDARY_SIDEBAR_SHIFT_PX, 0],
    { clamp: true }
  )

  const contentStyle: MotionStyle = {
    "--secondary-sidebar-width": width,
    x: reduceMotion ? 0 : x,
    filter: reduceMotion ? "blur(0px)" : filter,
  } as MotionStyle

  return (
    <motion.aside
      aria-label="会话侧边栏"
      data-slot="secondary-sidebar"
      className="relative"
      style={contentStyle}
    >
      <SecondarySidebarHeader activeItem={activeItem} />

      {sessions.length === 0 && (
        <div
          className="flex min-h-0 flex-1 items-center justify-center p-4"
          data-slot="secondary-empty-state"
        >
          <p className="text-sm leading-5 font-medium text-muted-foreground">
            暂无会话
          </p>
        </div>
      )}

      {sessions.length > 0 && (
        <SessionList
          onSessionAction={applySessionAction}
          sessions={sessions}
        />
      )}

      <SecondarySidebarFooter
        activeItem={activeItem}
        onSelect={onSelect}
      />
    </motion.aside>
  )
}
