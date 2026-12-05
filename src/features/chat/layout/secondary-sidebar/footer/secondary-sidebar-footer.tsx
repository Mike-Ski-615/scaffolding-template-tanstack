
import UserAvatar from "#/components/auth/user-avatar";
import UserMenuContent from "#/components/auth/user-menu";
import { authClient } from "#/lib/auth/auth-client";
import type { ChatNavItem } from "@/features/chat/navigation/navigation-types";
import { Button } from "@ui-sdk/react/button";
import { Menu, MenuTrigger } from "@ui-sdk/react/menu";
import { ChevronsUpDown } from "lucide-react";
import MobileNavigation from "../../mobile-navigation/mobile-navigation";
import SecondarySidebarSearch from "../secondary-sidebar-search";

function SecondaryFooterUser() {
  const { data: session, isPending, error } = authClient.useSession();

  if (isPending) {
    return (
      <div data-slot="secondary-footer-user">
        <div className="flex h-12 items-center gap-3 px-3">
          <div className="size-8 animate-pulse rounded-full bg-muted" />

          <div className="grid flex-1 gap-2">
            <div className="h-3 w-20 animate-pulse rounded-md bg-muted" />
            <div className="h-2.5 w-28 animate-pulse rounded-md bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !session?.user) {
    return null;
  }

  return (
    <div data-slot="secondary-footer-user">
      <Menu>
        <MenuTrigger render={<Button className="size-full" />}>
          <UserAvatar user={session.user} />
          <div className="grid flex-1 gap-0.5 text-left text-sm leading-5">
            <span className="truncate text-sm leading-5 font-semibold text-foreground">
              {session.user.name}
            </span>
            <span className="truncate text-sm leading-5 font-medium text-muted-foreground">
              {session.user.email}
            </span>
          </div>
          <ChevronsUpDown className="ml-auto" aria-hidden="true" />
        </MenuTrigger>
        <UserMenuContent user={session.user} side="right" />
      </Menu>
    </div>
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
    <footer className="flex shrink-0 flex-col" data-slot="secondary-footer">
      <div data-slot="secondary-footer-controls">
        <div
          className="flex items-center gap-2 p-2"
          data-slot="secondary-footer-search-row"
        >
          <SecondarySidebarSearch className="min-w-0 flex-1" />
          <MobileNavigation activeItem={activeItem} onSelect={onSelect} />
        </div>
      </div>
      <SecondaryFooterUser />
    </footer>
  );
}
