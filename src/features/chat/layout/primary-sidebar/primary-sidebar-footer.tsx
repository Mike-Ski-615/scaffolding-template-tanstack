
import { QrCode, Settings } from "lucide-react";

import UserAvatar from "#/components/auth/user-avatar";
import UserMenuContent from "#/components/auth/user-menu";
import { authClient } from "#/lib/auth/auth-client";
import MobileAppDownloadTooltip from "@/features/mobile-app-download/mobile-app-download-tooltip";
import { SettingsDialog } from "@/features/settings/settings-dialog";
import { Button } from "@ui-sdk/react/button";
import { Menu, MenuTrigger } from "@ui-sdk/react/menu";

function PrimaryFooterAvatar() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return (
      <li data-slot="primary-footer-user">
        <Button disabled className="size-8" aria-label="正在加载账户">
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
        <MenuTrigger render={<Button className="size-8" aria-label="打开账户菜单" />}>
          <UserAvatar user={session.user} />
        </MenuTrigger>
        <UserMenuContent user={session.user} side="right" />
      </Menu>
    </li>
  );
}

export default function PrimarySidebarFooter() {
  return (
    <footer className="flex shrink-0 flex-col p-2">
      <ul className="flex w-full flex-col gap-1">
        <li>
          <MobileAppDownloadTooltip
            trigger={
              <Button aria-label="手机">
                <QrCode aria-hidden="true" />
              </Button>
            }
          />
        </li>
        <li>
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
