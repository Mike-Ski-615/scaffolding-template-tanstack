
import { QrCode, Settings } from "lucide-react";

import UserMenuButton from "#/components/auth/user-menu-button";
import UserAvatar from "#/components/auth/user-avatar";
import { authClient } from "#/lib/auth/auth-client";
import MobileAppDownloadTooltip from "#/features/mobile-app-download/mobile-app-download-tooltip";
import { SettingsDialog } from "#/features/settings/settings-dialog";
import { Button } from "@ui-sdk/react/button";

function PrimaryFooterAvatar() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <Button
        disabled
        aria-label="正在加载账户"
        className={
          "box-border mt-0 h-0 w-8 shrink-0 justify-center overflow-clip p-0 opacity-0 blur-[2px] invisible " +
          "[transition:height_150ms_cubic-bezier(0.4,0,1,1),margin-block_150ms_ease-out,opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms] " +
          "motion-reduce:transition-none! " +
          "sm:mt-1 sm:h-8 sm:opacity-100 sm:blur-[0px] sm:visible " +
          "sm:[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),margin-block_200ms_ease-out,opacity_200ms_ease-out,filter_200ms_ease-out,visibility_0s_linear_0s] " +
          "lg:mt-0 lg:h-0 lg:opacity-0 lg:blur-[2px] lg:invisible " +
          "lg:[transition:height_150ms_cubic-bezier(0.4,0,1,1),margin-block_150ms_ease-out,opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms]"
        }
        data-slot="primary-footer-user"
        data-size="lg"
        data-variant="ghost"
      >
        <div className="size-8 shrink-0 animate-pulse rounded-md bg-muted" />
      </Button>
    );
  }

  if (!session?.user) {
    return null;
  }

  return (
    <UserMenuButton
      className={
        "box-border mt-0 h-0 w-8 shrink-0 justify-center overflow-clip p-0 opacity-0 blur-[2px] invisible " +
        "[transition:height_150ms_cubic-bezier(0.4,0,1,1),margin-block_150ms_ease-out,opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms] " +
        "motion-reduce:transition-none! " +
        "sm:mt-1 sm:h-8 sm:opacity-100 sm:blur-[0px] sm:visible " +
        "sm:[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),margin-block_200ms_ease-out,opacity_200ms_ease-out,filter_200ms_ease-out,visibility_0s_linear_0s] " +
        "lg:mt-0 lg:h-0 lg:opacity-0 lg:blur-[2px] lg:invisible " +
        "lg:[transition:height_150ms_cubic-bezier(0.4,0,1,1),margin-block_150ms_ease-out,opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms]"
      }
      dataSlot="primary-footer-user"
      user={session.user}
    >
      <UserAvatar data-shape="md" user={session.user} />
    </UserMenuButton>
  );
}

export default function PrimarySidebarFooter() {
  return (
    <footer className="flex shrink-0 flex-col p-2">
      <MobileAppDownloadTooltip
        trigger={
          <Button aria-label="手机" data-icon="true" data-variant="ghost">
            <QrCode aria-hidden="true" />
          </Button>
        }
      />
      <SettingsDialog
        trigger={
          <Button
            aria-label="设置"
            data-icon="true"
            data-variant="ghost"
          >
            <Settings aria-hidden="true" />
          </Button>
        }
      />
      <PrimaryFooterAvatar />
    </footer>
  );
}
