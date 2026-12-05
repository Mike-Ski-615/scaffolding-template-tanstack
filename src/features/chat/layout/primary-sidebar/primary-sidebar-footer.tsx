
import { QrCode, Settings } from "lucide-react";

import { Button } from "@ui-sdk/react/button";
import { Menu, MenuTrigger } from "@ui-sdk/react/menu";
import UserAvatar from "#/components/auth/user-avatar";
import UserMenuContent from "#/components/auth/user-menu";
import MobileAppDownloadTooltip from "@/features/mobile-app-download/mobile-app-download-tooltip";
import { SettingsDialog } from "@/features/settings/settings-dialog";
import { authClient } from "#/lib/auth/auth-client";

function PrimaryFooterAvatar() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <li data-slot="primary-footer-user">
        <Button disabled aria-label="正在加载账户">
          <div className="size-6 animate-pulse rounded-full bg-muted" />
        </Button>
      </li>
    );
  }

  if (!session?.user) {
    return null;
  }

  return (
    <li data-slot="primary-footer-user">
      <Menu>
        <MenuTrigger render={<Button aria-label="打开账户菜单" />}>
          <UserAvatar user={session.user} />
        </MenuTrigger>
        <UserMenuContent user={session.user} side="right" />
      </Menu>
    </li>
  );
}

export default function PrimarySidebarFooter() {
  return (
    <footer className="flex shrink-0 flex-col p-1.5">
      <ul className="flex w-full flex-col">
        <li>
          <MobileAppDownloadTooltip
            trigger={
              <Button aria-label="手机">
                <QrCode aria-hidden="true" />
              </Button>
            }
          />
        </li>
        <li className="mt-1">
          <SettingsDialog
            trigger={
              <Button aria-label="设置">
                <Settings aria-hidden="true" />
              </Button>
            }
          />
        </li>
        <PrimaryFooterAvatar />
      </ul>
    </footer>
  );
}
