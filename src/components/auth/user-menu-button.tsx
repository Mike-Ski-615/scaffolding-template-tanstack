import { Button } from "@ui-sdk/react/button";
import { Menu, MenuTrigger } from "@ui-sdk/react/menu";
import { ChevronsUpDown } from "lucide-react";

import type { User } from "#/lib/auth/auth";
import UserAvatar from "./user-avatar";
import UserMenuContent from "./user-menu";

type UserMenuButtonProps = {
  className?: string;
  dataSlot?: string;
  full?: boolean;
  user: User;
};

export default function UserMenuButton({
  className,
  dataSlot,
  full = false,
  user,
}: UserMenuButtonProps) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            aria-label={`打开${user.name}的账户菜单`}
            className={className}
            data-icon={full ? undefined : "true"}
            data-size="lg"
            data-slot={dataSlot}
            data-variant="ghost"
          />
        }
      >
        <UserAvatar user={user} />
        {full && (
          <span className="grid min-w-0 flex-1 text-left text-sm leading-5">
            <span className="truncate text-sm leading-5 font-semibold text-foreground">
              {user.name}
            </span>
            <span className="truncate text-sm leading-5 font-medium text-muted-foreground">
              {user.email}
            </span>
          </span>
        )}
        {full && <ChevronsUpDown className="ms-auto" aria-hidden="true" />}
      </MenuTrigger>
      <UserMenuContent user={user} side="right" />
    </Menu>
  );
}
