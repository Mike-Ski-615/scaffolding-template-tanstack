import { Button } from "@ui-sdk/react/button";
import { Menu, MenuTrigger } from "@ui-sdk/react/menu";
import { cn } from "cn";
import { ChevronsUpDown } from "lucide-react";
import type { ReactNode } from "react";

import type { User } from "#/lib/auth/auth";
import UserAvatar from "./user-avatar";
import UserMenuContent from "./user-menu";

type AccountButtonPlacement = "primary-footer-user" | "secondary-footer-user";

const accountButtonStateClassName = {
  hidden: "opacity-0 blur-[2px] invisible",
  lgHidden: "lg:opacity-0 lg:blur-[2px] lg:invisible",
  lgVisible: "lg:opacity-100 lg:blur-none lg:visible",
  smVisible: "sm:opacity-100 sm:blur-none sm:visible",
} as const;

const accountButtonTransitionClassName = {
  collapse:
    "[transition:height_150ms_cubic-bezier(0.4,0,1,1),margin-block_150ms_ease-out,opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms]",
  lgCollapse:
    "lg:[transition:height_150ms_cubic-bezier(0.4,0,1,1),margin-block_150ms_ease-out,opacity_150ms_ease-out,filter_150ms_ease-out,visibility_0s_linear_150ms]",
  lgExpand:
    "lg:[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),margin-block_200ms_ease-out,opacity_200ms_ease-out,filter_200ms_ease-out,visibility_0s_linear_0s]",
  smExpand:
    "sm:[transition:height_200ms_cubic-bezier(0.22,1,0.36,1),margin-block_200ms_ease-out,opacity_200ms_ease-out,filter_200ms_ease-out,visibility_0s_linear_0s]",
} as const;

const accountButtonBaseClassName = cn(
  "box-border shrink-0 overflow-clip",
  accountButtonStateClassName.hidden,
  accountButtonTransitionClassName.collapse,
  "motion-reduce:transition-none!",
);

const accountButtonPlacementClassName = {
  "primary-footer-user": cn(
    "w-8 h-0 justify-center p-0 my-0",
    "sm:h-8 sm:mt-1",
    accountButtonStateClassName.smVisible,
    accountButtonTransitionClassName.smExpand,
    "lg:h-0 lg:mt-0",
    accountButtonStateClassName.lgHidden,
    accountButtonTransitionClassName.lgCollapse,
  ),
  "secondary-footer-user": cn(
    "h-0 self-stretch mx-2 my-0",
    "lg:h-12 lg:my-2",
    accountButtonStateClassName.lgVisible,
    accountButtonTransitionClassName.lgExpand,
  ),
} satisfies Record<AccountButtonPlacement, string>;

export function getAccountButtonClassName(dataName?: string) {
  return cn(
    accountButtonBaseClassName,
    dataName === "primary-footer-user" ||
      dataName === "secondary-footer-user"
      ? accountButtonPlacementClassName[dataName]
      : undefined,
  );
}

type UserMenuButtonProps = {
  children?: ReactNode;
  className?: string;
  dataName?: AccountButtonPlacement;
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
            className={cn(getAccountButtonClassName(dataName), className)}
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
