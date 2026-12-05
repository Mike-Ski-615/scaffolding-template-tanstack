"use client"

import { cn } from "cn"

import { SecondarySidebarDivider } from "./secondary-sidebar-parts"

export default function SecondarySidebarHandle({
  className,
}: {
  className?: string
}) {
  return (
    <SecondarySidebarDivider
      aria-label="调整二级侧边栏大小"
      className={cn("secondary-sidebar-resize-handle", className)}
    >
      <span
        aria-hidden="true"
        className="secondary-sidebar-resize-grip"
      />
    </SecondarySidebarDivider>
  )
}
