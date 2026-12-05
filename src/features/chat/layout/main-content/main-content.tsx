
import type { ReactNode } from "react"

import SecondarySidebarHandle from "../secondary-sidebar/secondary-sidebar-handle"
import MainContentHeader from "./main-content-header"

type MainContentProps = {
  children: ReactNode
}

export default function MainContent({ children }: MainContentProps) {
  return (
    <div
      className="relative"
      data-slot="main-content"
    >
      <MainContentHeader />
      <SecondarySidebarHandle />

      <div
        data-slot="main-scroll"
        className="min-h-0 flex-1 scrollbar-gutter-stable overflow-y-auto overscroll-contain"
      >
        {children}
      </div>
    </div>
  )
}
