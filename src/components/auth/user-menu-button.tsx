import { Button } from "@ui-sdk/react/button";
import { Menu, MenuTrigger } from "@ui-sdk/react/menu";
import { cn } from "cn";
import { ChevronsUpDown } from "lucide-react";
import type { ReactNode } from "react";

import type { User } from "#/lib/auth/auth";
import styles from "./account-button.module.css";
import UserAvatar from "./user-avatar";
import UserMenuContent from "./user-menu";

type UserMenuButtonProps = {
  children?: ReactNode;
  className?: string;
  dataName?: string;
  full?: boolean;
  user: User;
};

export default function UserMenuButton({
  children,
  className,
  dataName,
  full = false,
  user,
}: UserMenuButtonProps) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            aria-label={`打开${user.name}的账户菜单`}
            className={cn(styles.root, className)}
            data-icon={full ? undefined : "true"}
            data-name={dataName}
            data-size={full ? "2xl" : "md"}
            data-variant="ghost"
          />
        }
      >
        {children ?? <UserAvatar user={user} />}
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
