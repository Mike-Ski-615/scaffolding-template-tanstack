
import type { ReactNode } from "react"

import MainContentHeader from "./main-content-header"

type MainContentProps = {
  children: ReactNode
}

export default function MainContent({ children }: MainContentProps) {
  return (
    <div
      className={
        "relative flex min-h-0 min-w-0 flex-1 self-stretch flex-col overflow-hidden bg-background " +
        "[transition:border-radius_300ms_ease-out,box-shadow_300ms_ease-out] " +
        "max-md:group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:invisible " +
        "max-md:group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:pointer-events-none " +
        "max-md:group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:[transition:border-radius_300ms_ease-out,box-shadow_300ms_ease-out,visibility_0s_linear_500ms] " +
        "max-md:group-data-[has-sessions=false]/sidebar-wrapper:visible " +
        "max-md:group-data-[has-sessions=false]/sidebar-wrapper:pointer-events-auto " +
        "max-md:group-data-[has-sessions=false]/sidebar-wrapper:[transition:border-radius_300ms_ease-out,box-shadow_300ms_ease-out,visibility_0s_linear_0s] " +
        "md:[transition:margin_300ms_ease-out,border-radius_300ms_ease-out,box-shadow_300ms_ease-out] " +
        "motion-reduce:transition-none! xl:m-2 xl:rounded-xl xl:[box-shadow:0_1px_2px_rgb(0_0_0/0.05)]"
      }
      data-slot="main-content"
    >
      <MainContentHeader />

      <div
        data-slot="main-scroll"
        className="min-h-0 flex-1 scrollbar-gutter-stable overflow-y-auto overscroll-contain group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:max-md:min-w-100 md:min-w-100"
      >
        <main data-slot="main" className="flex min-h-full flex-col">
          {children}
        </main>
      </div>
    </div>
  )
}
