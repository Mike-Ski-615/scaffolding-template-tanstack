
import {
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuItemIcon,
  MenuSeparator,
} from "@ui-sdk/react/menu";
import UserAvatar from "./user-avatar";

import type { User } from "#/lib/auth/auth";
import { authClient } from "#/lib/auth/auth-client";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { BadgeCheck, Bell, CreditCard, LogOut, Sparkles } from "lucide-react";
import type { ComponentProps } from "react";

type UserMenuContentProps = {
  user: User;
  side?: ComponentProps<typeof MenuContent>["side"];
};

function UserMenuIdentity({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-2 text-left text-sm">
      <UserAvatar user={user} />
      <div className="grid flex-1 gap-0.5 text-left text-sm leading-5">
        <span className="truncate text-sm leading-5 font-semibold text-foreground">
          {user.name}
        </span>
        <span className="truncate text-sm leading-5 font-medium text-muted-foreground">
          {user.email}
        </span>
      </div>
    </div>
  );
}

export default function UserMenuContent({
  user,
  side = "right",
}: UserMenuContentProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return (
    <MenuContent side={side} align="end" sideOffset={4}>
      <MenuGroup>
        <MenuGroupLabel>
          <UserMenuIdentity user={user} />
        </MenuGroupLabel>
        <MenuSeparator />
        <MenuItem>
          <MenuItemIcon>
            <Sparkles />
          </MenuItemIcon>
          升级到专业版
        </MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuGroup>
        <MenuItem>
          <MenuItemIcon>
            <BadgeCheck />
          </MenuItemIcon>
          账户
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <CreditCard />
          </MenuItemIcon>
          账单
        </MenuItem>
        <MenuItem>
          <MenuItemIcon>
            <Bell />
          </MenuItemIcon>
          通知
        </MenuItem>
      </MenuGroup>
      <MenuSeparator />
      <MenuItem
        destructive
        onClick={async () => {
          await authClient.signOut({
            fetchOptions: {
              onSuccess: () => {
                queryClient.clear();
                void navigate({ to: "/login" });
              },
            },
          });
        }}
      >
        <MenuItemIcon mirror>
          <LogOut />
        </MenuItemIcon>
        退出登录
      </MenuItem>
    </MenuContent>
  );
}

export { UserMenuIdentity };
