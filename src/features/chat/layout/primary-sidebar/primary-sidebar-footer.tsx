
import { QrCode, Settings } from "lucide-react";

import accountButtonStyles from "#/components/auth/account-button.module.css";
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
        className={accountButtonStyles.root}
        data-name="primary-footer-user"
        data-size="md"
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
      dataName="primary-footer-user"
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
