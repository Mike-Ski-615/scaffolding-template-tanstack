
import { Button } from "@ui-sdk/react/button"
import type { LucideIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { SESSION_ACTION_SIZE_PX } from "../../secondary-sidebar-config"
import { cn } from "cn"

type SessionActionButtonProps = {
  agentConfirm?: string
  className?: string
  icon: LucideIcon
  label: string
  onActivate: () => void
  onFocus: () => void
  visible: boolean
}

export default function SessionActionButton({
  agentConfirm,
  className,
  icon: Icon,
  label,
  onActivate,
  onFocus,
  visible,
}: SessionActionButtonProps) {
  const reduceMotion = useReducedMotion()

  return (
    <Button
      render={
        <motion.button
          aria-hidden={!visible}
          animate={{
            opacity: visible ? 1 : 0,
            scale: visible ? 1 : 0.95,
          }}
          initial={{ opacity: 0, scale: 0.95 }}
          style={{
            width: SESSION_ACTION_SIZE_PX,
            height: SESSION_ACTION_SIZE_PX,
            pointerEvents: visible ? "auto" : "none",
          }}
          tabIndex={visible ? 0 : -1}
          transition={{ type: "spring", duration: 0.3, bounce: 0 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
        />
      }
      aria-label={label}
      className={cn(
        "flex size-10 shrink-0 touch-manipulation items-center justify-center rounded-full text-white outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className
      )}
      data-agent-confirm={agentConfirm}
      onClick={(event) => {
        event.stopPropagation()
        onActivate()
      }}
      onFocus={onFocus}
      onPointerDown={(event) => event.stopPropagation()}
      type="button"
    >
      <Icon aria-hidden="true" className="size-5" />
    </Button>
  )
}
