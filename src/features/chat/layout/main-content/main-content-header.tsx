import { Link } from "@tanstack/react-router";
import { Separator } from "@ui-sdk/react/separator";
import { ChevronRightIcon } from "lucide-react";

import { useNavLabel } from "#/features/chat/navigation/use-nav-label";

import SecondarySidebarTrigger from "../secondary-sidebar/secondary-sidebar-trigger";

export default function MainContentHeader() {
  const navLabel = useNavLabel();

  return (
    <header
      className={
        "box-border flex h-0 shrink-0 items-center gap-2 overflow-hidden border-b-0 bg-background px-2 py-0 " +
        "opacity-0 blur-[2px] invisible pointer-events-none " +
        "[transition:height_150ms_cubic-bezier(0.4,0,1,1),padding-block_150ms_ease-out,border-bottom-width_150ms_ease-out,opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms] " +
        "motion-reduce:transition-none! group-data-[has-sessions=true]/sidebar-wrapper:group-has-data-[panel=main]/sidebar-wrapper:max-md:min-w-100 md:min-w-100 " +
        "lg:h-12 lg:border-b lg:py-2 lg:opacity-100 lg:blur-[0px] lg:visible lg:pointer-events-auto " +
        "lg:[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),padding-block_200ms_ease-out,border-bottom-width_200ms_ease-out,opacity_200ms_ease-out,filter_200ms_ease-out,visibility_0s_linear_0s]"
      }
      data-slot="main-content-header"
    >
      <SecondarySidebarTrigger />
      <Separator
        orientation="vertical"
        className="my-auto data-[orientation=vertical]:h-4"
      />
      <nav aria-label="面包屑导航">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <li>
            <Link to="/">首页</Link>
          </li>
          <li role="presentation" aria-hidden="true">
            <ChevronRightIcon className="size-3.5" />
          </li>
          <li>
            <span aria-current="page" className="font-semibold text-foreground">
              {navLabel}
            </span>
          </li>
        </ol>
      </nav>
    </header>
  );
}
