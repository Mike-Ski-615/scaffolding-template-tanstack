import { PlusIcon } from "lucide-react";

import { Button } from "@ui-sdk/react/button";
import type { ChatNavItem } from "@/features/chat/navigation/navigation-types";

import SecondarySidebarSearch from "./secondary-sidebar-search";

type SecondarySidebarHeaderProps = {
  activeItem: ChatNavItem;
};

export default function SecondarySidebarHeader({
  activeItem,
}: SecondarySidebarHeaderProps) {
  return (
    <header className="flex shrink-0 flex-col px-4 pt-2 pb-0 sm:pt-1 sm:pb-2">
      <div className="flex w-full items-center justify-between gap-2">
        <div className="text-xl leading-6 font-bold text-foreground md:text-lg md:leading-5 md:font-semibold">
          {activeItem.label}
        </div>
        <Button type="button" aria-label="新建会话" className="shrink-0">
          <PlusIcon aria-hidden="true" />
        </Button>
      </div>
      <div data-slot="secondary-header-search">
        <SecondarySidebarSearch />
      </div>
    </header>
  );
}
