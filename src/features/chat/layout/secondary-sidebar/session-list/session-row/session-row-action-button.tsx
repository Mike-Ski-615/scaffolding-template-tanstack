
import { Button } from "@ui-sdk/react/button"
import type { LucideIcon } from "lucide-react"

import { cn } from "cn"

type SessionActionButtonProps = {
  className?: string
  icon: LucideIcon
  label: string
  onActivate: () => void
}

export default function SessionActionButton({
  className,
  icon: Icon,
  label,
  onActivate,
}: SessionActionButtonProps) {
  return (
    <Button
      aria-label={label}
      className={cn(
        "flex size-10 shrink-0 touch-manipulation items-center justify-center text-white outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.96] motion-reduce:transition-none",
        className
      )}
      data-icon="true"
      data-shape="circle"
      data-variant="ghost"
      onClick={(event) => {
        event.stopPropagation()
        onActivate()
      }}
      onPointerDown={(event) => event.stopPropagation()}
      tabIndex={-1}
      type="button"
    >
      <Icon aria-hidden="true" className="size-5" />
    </Button>
  )
}
