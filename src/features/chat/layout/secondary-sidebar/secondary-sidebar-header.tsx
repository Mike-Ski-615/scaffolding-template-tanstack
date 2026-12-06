import { PlusIcon } from "lucide-react";

import type { ChatNavItem } from "@/features/chat/navigation/navigation-types";
import { Button } from "@ui-sdk/react/button";

import SecondarySidebarSearch from "./secondary-sidebar-search";

type SecondarySidebarHeaderProps = {
  activeItem: ChatNavItem;
};

export default function SecondarySidebarHeader({
  activeItem,
}: SecondarySidebarHeaderProps) {
  return (
    <header className="flex w-(--secondary-sidebar-content-width) min-w-0 shrink-0 flex-col gap-y-0 p-2 sm:gap-y-4">
      <div className="flex h-8 w-full items-center justify-between gap-2">
        <div className="text-xl leading-6 font-bold text-foreground md:text-lg md:leading-5 md:font-semibold">
          {activeItem.label}
        </div>
        <Button
          type="button"
          aria-label="新建会话"
          className="shrink-0"
          data-icon="true"
          data-variant="default"
        >
          <PlusIcon aria-hidden="true" />
        </Button>
      </div>
      <div
        className={
          "invisible h-0 overflow-hidden opacity-0 blur-[2px] " +
          "[transition:height_150ms_cubic-bezier(0.4,0,1,1),opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms] " +
          "motion-reduce:transition-none! " +
          "sm:visible sm:h-8 sm:overflow-visible sm:opacity-100 sm:blur-[0px] " +
          "sm:[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),opacity_200ms_ease-out,filter_200ms_ease-out,visibility_0s_linear_0s]"
        }
        data-slot="secondary-header-search"
      >
        <SecondarySidebarSearch />
      </div>
    </header>
  );
}
