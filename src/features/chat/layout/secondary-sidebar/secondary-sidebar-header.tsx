import { PlusIcon } from "lucide-react";

import { useNavLabel } from "#/features/chat/navigation/use-nav-label";
import { Button } from "@ui-sdk/react/button";

import SecondarySidebarSearch from "./secondary-sidebar-search";

export default function SecondarySidebarHeader() {
  const navLabel = useNavLabel();

  return (
    <header
      className="flex min-h-14 w-(--secondary-sidebar-content-width) min-w-0 shrink-0 flex-col justify-center gap-y-0 px-2 pt-0 pb-2 [transition:height_200ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none! sm:h-auto sm:justify-start sm:gap-y-4 sm:p-2"
      data-slot="secondary-sidebar-header"
    >
      <div className="flex h-10 w-full items-center justify-between gap-2 sm:h-8">
        <div className="ml-2 text-2xl leading-8 font-bold text-foreground sm:ml-0 sm:text-xl sm:leading-6 sm:font-semibold md:text-lg md:leading-5 md:font-semibold">
          {navLabel}
        </div>
        <Button
          type="button"
          aria-label="新建会话"
          className="shrink-0 sm:[--button-height:var(--ui-size-md)] sm:[--button-icon-size:var(--ui-icon-size-md)]"
          data-icon="true"
          data-size="sm"
          data-variant="default"
        >
          <PlusIcon aria-hidden="true" />
        </Button>
      </div>
      <div
        className={
          "invisible h-0 overflow-hidden opacity-0 " +
          "[transition:height_150ms_cubic-bezier(0.4,0,1,1),opacity_150ms_ease-out,visibility_0s_linear_150ms]" +
          "motion-reduce:transition-none! " +
          "sm:visible sm:h-8 sm:overflow-visible sm:opacity-100 " +
          "sm:[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),opacity_200ms_ease-out,visibility_0s_linear_0s]"
        }
        data-slot="secondary-header-search"
      >
        <SecondarySidebarSearch />
      </div>
    </header>
  );
}
