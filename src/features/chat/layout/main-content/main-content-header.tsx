import { Separator } from "@ui-sdk/react/separator";
import { ChevronRightIcon } from "lucide-react";

import SecondarySidebarTrigger from "../secondary-sidebar/secondary-sidebar-trigger";

export default function MainContentHeader() {
  return (
    <header
      className="flex h-12 shrink-0 items-center gap-2 border-b bg-background p-2"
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
            <a href="#">所有收件箱</a>
          </li>
          <li role="presentation" aria-hidden="true">
            <ChevronRightIcon className="size-3.5" />
          </li>
          <li>
            <span aria-current="page" className="font-semibold text-foreground">
              收件箱
            </span>
          </li>
        </ol>
      </nav>
    </header>
  );
}
