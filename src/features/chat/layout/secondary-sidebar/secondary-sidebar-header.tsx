import { cn } from "cn";
import { PlusIcon } from "lucide-react";

import { useIsHomeRoute } from "#/features/chat/navigation/use-is-home-route";
import { useNavLabel } from "#/features/chat/navigation/use-nav-label";
import { Button } from "@ui-sdk/react/button";

import SecondarySidebarSearch from "./secondary-sidebar-search";

export default function SecondarySidebarHeader() {
  const navLabel = useNavLabel();
  const isHomeRoute = useIsHomeRoute();

  return (
    <header
      className={cn(
        "flex h-12 w-(--secondary-sidebar-content-width) min-w-0 shrink-0 flex-col justify-center gap-y-0 p-2 [transition:height_200ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none! sm:h-auto sm:justify-start sm:gap-y-4",
        isHomeRoute && "max-sm:h-14"
      )}
      data-slot="secondary-sidebar-header"
    >
      <div
        className={cn(
          "flex w-full items-center justify-between gap-2",
          isHomeRoute ? "h-10" : "h-8"
        )}
      >
        <div className="text-2xl leading-8 font-bold text-foreground sm:text-xl sm:leading-6 sm:font-semibold md:text-lg md:leading-5 md:font-semibold">
          {navLabel}
        </div>
        <Button
          type="button"
          aria-label="新建会话"
          className="shrink-0"
          data-icon="true"
          data-size={isHomeRoute ? "xl" : undefined}
          data-variant="default"
        >
          <PlusIcon aria-hidden="true" />
        </Button>
      </div>
      <div
        className={
          "invisible h-0 overflow-hidden opacity-0 blur-[2px] " +
          "[transition:height_150ms_cubic-bezier(0.4,0,1,1),opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms]" +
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
