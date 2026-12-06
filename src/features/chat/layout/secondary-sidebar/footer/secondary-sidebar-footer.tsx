
import UserMenuButton from "#/components/auth/user-menu-button";
import { authClient } from "#/lib/auth/auth-client";
import type { ChatNavItem } from "@/features/chat/navigation/navigation-types";
import { Button } from "@ui-sdk/react/button";
import MobileNavigation from "../../mobile-navigation/mobile-navigation";
import SecondarySidebarSearch from "../secondary-sidebar-search";

function SecondaryFooterUser() {
  const { data: session, isPending, error } = authClient.useSession();

  if (isPending) {
    return (
      <Button
        disabled
        aria-label="正在加载账户"
        className={
          "box-border mx-2 my-0 h-0 self-stretch overflow-clip opacity-0 blur-[2px] invisible " +
          "[transition:height_150ms_cubic-bezier(0.4,0,1,1),margin-block_150ms_ease-out,opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms] " +
          "motion-reduce:transition-none! " +
          "lg:my-2 lg:h-12 lg:opacity-100 lg:blur-[0px] lg:visible " +
          "lg:[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),margin-block_200ms_ease-out,opacity_200ms_ease-out,filter_200ms_ease-out,visibility_0s_linear_0s]"
        }
        data-slot="secondary-footer-user"
        data-variant="ghost"
      >
        <div className="flex h-12 items-center gap-3 px-3">
          <div className="size-8 animate-pulse rounded-full bg-muted" />

          <div className="grid flex-1 gap-2">
            <div className="h-3 w-20 animate-pulse rounded-md bg-muted" />
            <div className="h-2.5 w-28 animate-pulse rounded-md bg-muted" />
          </div>
        </div>
      </Button>
    );
  }

  if (error || !session?.user) {
    return null;
  }

  return (
    <UserMenuButton
      className={
        "box-border mx-2 my-0 h-0 self-stretch overflow-clip opacity-0 blur-[2px] invisible " +
        "[transition:height_150ms_cubic-bezier(0.4,0,1,1),margin-block_150ms_ease-out,opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms] " +
        "motion-reduce:transition-none! " +
        "lg:my-2 lg:h-12 lg:opacity-100 lg:blur-[0px] lg:visible " +
        "lg:[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),margin-block_200ms_ease-out,opacity_200ms_ease-out,filter_200ms_ease-out,visibility_0s_linear_0s]"
      }
      dataSlot="secondary-footer-user"
      full
      user={session.user}
    />
  );
}

export default function SecondarySidebarFooter({
  activeItem,
  onSelect,
}: {
  activeItem: ChatNavItem;
  onSelect: (item: ChatNavItem) => void;
}) {
  return (
    <footer
      className="flex w-(--secondary-sidebar-content-width) min-w-0 shrink-0 flex-col"
      data-slot="secondary-footer"
    >
      <div
        className={
          "box-border flex h-12 items-center gap-2 overflow-clip p-2 opacity-100 visible " +
          "[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),padding-block_200ms_ease-out,opacity_200ms_ease-out,visibility_0s_linear_0s] " +
          "motion-reduce:transition-none! sm:h-0 sm:p-0 sm:opacity-0 sm:invisible " +
          "sm:[transition:height_150ms_cubic-bezier(0.4,0,1,1),padding-block_150ms_ease-out,opacity_150ms_ease-out,visibility_0s_linear_150ms]"
        }
        data-slot="secondary-footer-controls"
      >
        <SecondarySidebarSearch className="min-w-0 flex-1" />
        <MobileNavigation activeItem={activeItem} onSelect={onSelect} />
      </div>
      <SecondaryFooterUser />
    </footer>
  );
}
