
import { motion } from "motion/react"
import type { ComponentProps } from "react"

import { cn } from "cn"

import { SECONDARY_SIDEBAR_MAX_WIDTH_PX } from "./secondary-sidebar-config"
import { useSecondarySidebarController } from "./use-secondary-sidebar-controller"

export default function SecondarySidebarHandle({
  className,
  ...props
}: ComponentProps<"div">) {
  const { beginDrag, endDrag, open, updateDrag } =
    useSecondarySidebarController()

  return (
    <>
      <motion.div
        aria-hidden="true"
        onPanStart={beginDrag}
        onPan={updateDrag}
        onPanEnd={endDrag}
        className="peer/handle absolute top-1/2 left-0 z-40 h-32 w-11 -translate-y-1/2 cursor-ew-resize touch-pan-y select-none"
        data-slot="secondary-sidebar-drag-layer"
      />

      <div
        role="separator"
        aria-label="调整二级侧边栏大小"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={SECONDARY_SIDEBAR_MAX_WIDTH_PX}
        aria-valuenow={open ? SECONDARY_SIDEBAR_MAX_WIDTH_PX : 0}
        aria-valuetext={open ? "已展开" : "已收起"}
        title="调整二级侧边栏大小"
        tabIndex={-1}
        data-slot="secondary-sidebar-handle"
        className={cn(
          "pointer-events-none absolute top-1/2 left-0 z-30 block h-32 w-1 translate-x-0.75 -translate-y-1/2 rounded-full bg-sidebar-foreground/70 transition-[opacity,background-color] [transition-duration:300ms,150ms] ease-out motion-reduce:transition-none starting:opacity-0 peer-hover/handle:bg-sidebar-foreground peer-active/handle:bg-sidebar-foreground",
          className
        )}
        {...props}
      />
    </>
  )
}
