"use client";

import { cn } from "cn";

import { SecondarySidebarDivider } from "./secondary-sidebar-parts";

export default function SecondarySidebarHandle({
  className,
}: {
  className?: string;
}) {
  return (
    <SecondarySidebarDivider
      aria-label="调整二级侧边栏大小"
      className={cn(
        "group/resize-handle relative z-30 hidden w-px min-w-px self-stretch cursor-ew-resize bg-transparent [box-shadow:none] " +
          "before:absolute before:inset-y-0 before:-inset-x-1.5 before:content-[''] " +
          "hover:bg-transparent hover:[box-shadow:none] focus-visible:bg-transparent focus-visible:[box-shadow:none] " +
          "data-[hovering]:bg-transparent data-[hovering]:[box-shadow:none] " +
          "data-[dragging]:bg-transparent data-[dragging]:[box-shadow:none] " +
          "pointer-coarse:before:-inset-x-3 md:block",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={
          "pointer-events-auto absolute top-1/2 left-[calc(100%+4px)] h-32 w-1 [transform:translateY(-50%)] rounded-[9999px] " +
          "bg-[color-mix(in_oklab,var(--sidebar-foreground)_70%,transparent)] cursor-ew-resize opacity-50 " +
          "[transition:transform_300ms_ease-out,opacity_300ms_ease-out,background-color_150ms_ease-out] " +
          "before:absolute before:inset-y-0 before:-inset-x-1.5 before:content-[''] " +
          "group-hover/resize-handle:bg-sidebar-foreground group-hover/resize-handle:opacity-100 " +
          "group-focus-visible/resize-handle:bg-sidebar-foreground group-focus-visible/resize-handle:opacity-100 " +
          "group-focus-visible/resize-handle:shadow-[0_0_0_3px_var(--ring)] " +
          "group-data-[hovering]/resize-handle:bg-sidebar-foreground group-data-[hovering]/resize-handle:opacity-100 " +
          "group-data-[dragging]/resize-handle:bg-sidebar-foreground group-data-[dragging]/resize-handle:opacity-100 " +
          "pointer-coarse:before:-inset-x-3 motion-reduce:transition-none! xl:[transform:translate(0.5rem,-50%)]"
        }
      />
    </SecondarySidebarDivider>
  );
}
