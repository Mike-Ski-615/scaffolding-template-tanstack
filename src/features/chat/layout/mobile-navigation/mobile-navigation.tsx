
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@ui-sdk/react/menu";
import { Button } from "@ui-sdk/react/button";
import { UserMenuIdentity } from "#/components/auth/user-menu";
import { chatNavigationItems } from "@/features/chat/navigation/navigation-fixtures";
import type { ChatNavItem } from "@/features/chat/navigation/navigation-types";
import { authClient } from "#/lib/auth/auth-client";
import type { User } from "#/lib/auth/auth";
import { cn } from "cn";
import { useNavigate } from "@tanstack/react-router";
import { CheckIcon, EllipsisIcon, LogOutIcon } from "lucide-react";

type MobileNavigationProps = {
  activeItem: ChatNavItem;
  className?: string;
  onSelect: (item: ChatNavItem) => void;
};

function MobileNavIdentity({
  isPending,
  user,
}: {
  isPending: boolean;
  user: User | null | undefined;
}) {
  if (isPending) {
    return (
      <MenuGroup>
        <MenuGroupLabel>
          <div className="flex items-center gap-2 px-1 py-1.5">
            <div className="size-8 animate-pulse rounded-full bg-muted" />
            <div className="grid flex-1 gap-2">
              <div className="h-3 w-20 animate-pulse rounded-md bg-muted" />
              <div className="h-2.5 w-28 animate-pulse rounded-md bg-muted" />
            </div>
          </div>
        </MenuGroupLabel>
        <MenuSeparator />
      </MenuGroup>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <MenuGroup>
      <MenuGroupLabel>
        <UserMenuIdentity user={user} />
      </MenuGroupLabel>
      <MenuSeparator />
    </MenuGroup>
  );
}

export default function MobileNavigation({
  activeItem,
  className,
  onSelect,
}: MobileNavigationProps) {
  const { data: session, isPending, error } = authClient.useSession();
  const navigate = useNavigate();
  const user = !error ? session?.user : null;

  const handleAction = async (value: string) => {
    if (value === "logout") {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            void navigate({ to: "/auth/login" });
          },
        },
      });
      return;
    }

    const item = chatNavigationItems.find((item) => item.id === value);

    if (item) {
      onSelect(item);
    }
  };

  return (
    <nav
      aria-label="移动端导航"
      data-slot="mobile-navigation"
      className={cn("shrink-0", className)}
    >
      <Menu onAction={handleAction}>
        <MenuTrigger
          render={
            <Button
              aria-label="打开导航和账户菜单"
              data-icon="true"
              data-size="sm"
              data-variant="ghost"
            />
          }
        >
          <EllipsisIcon aria-hidden="true" />
        </MenuTrigger>
        <MenuContent
          align="end"
          className="w-(--anchor-width) min-w-56"
          side="top"
        >
          <MobileNavIdentity isPending={isPending} user={user} />

          <MenuGroup>
            {chatNavigationItems.map((item) => {
              const isActive = activeItem.id === item.id;

              return (
                <MenuItem
                  key={item.id}
                  aria-current={isActive ? "page" : undefined}
                  value={item.id}
                >
                  <item.icon aria-hidden="true" />
                  {item.label}
                  {isActive && (
                    <CheckIcon className="ms-auto size-4" aria-hidden="true" />
                  )}
                </MenuItem>
              );
            })}
          </MenuGroup>
          <MenuSeparator />
          <MenuItem destructive value="logout">
            <LogOutIcon aria-hidden="true" />
            退出登录
          </MenuItem>
        </MenuContent>
      </Menu>
    </nav>
  );
}
