import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@ui-sdk/react/menu";
import { Button } from "@ui-sdk/react/button";
import { usePreference } from "@ui-sdk/react/preferences";
import { UserMenuIdentity } from "#/components/auth/user-menu";
import { chatNavigationItems } from "#/features/chat/navigation/navigation-fixtures";
import { useIsConversationRoute } from "#/features/chat/navigation/use-is-conversation-route";
import { authClient } from "#/lib/auth/auth-client";
import type { User } from "#/lib/auth/auth";
import { colorScheme } from "#/lib/color-scheme";
import { cn } from "cn";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  CheckIcon,
  ChevronRightIcon,
  EllipsisIcon,
  LogOutIcon,
  MonitorIcon,
  MoonIcon,
  SunIcon,
  SunMoonIcon,
} from "lucide-react";

type MobileNavigationProps = {
  className?: string;
  large?: boolean;
};

const themeLabels = {
  dark: "深色",
  light: "浅色",
  system: "跟随系统",
} as const;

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
  className,
  large = false,
}: MobileNavigationProps) {
  const { data: session, isPending, error } = authClient.useSession();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { value: theme } = usePreference(colorScheme);
  const user = !error ? session?.user : null;
  const isConversationRoute = useIsConversationRoute();

  const handleAction = async (value: string) => {
    if (value === "theme-light") {
      colorScheme.set("light");
      return;
    }

    if (value === "theme-dark") {
      colorScheme.set("dark");
      return;
    }

    if (value === "theme-system") {
      colorScheme.set("system");
      return;
    }

    if (value === "logout") {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            queryClient.clear();
            void navigate({ to: "/login" });
          },
        },
      });
      return;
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
              data-size={large ? "xl" : "sm"}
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
            {chatNavigationItems.map((item) => (
              <MenuItem
                key={item.id}
                value={item.id}
                render={
                  <Link
                    activeProps={{ "data-selected": "" }}
                    aria-current={
                      item.id === "conversations" && isConversationRoute
                        ? "page"
                        : undefined
                    }
                    className="group/mobile-nav-item"
                    data-selected={
                      item.id === "conversations" && isConversationRoute
                        ? ""
                        : undefined
                    }
                    to={item.to}
                  />
                }
              >
                <item.icon aria-hidden="true" />
                {item.label}
                <CheckIcon
                  aria-hidden="true"
                  className="ms-auto size-4 opacity-0 group-data-[selected]/mobile-nav-item:opacity-100"
                />
              </MenuItem>
            ))}
          </MenuGroup>
          <MenuSeparator />
          <MenuSub>
            <MenuSubTrigger>
              <SunMoonIcon aria-hidden="true" className="size-4" />
              <span>主题</span>
              <span className="ms-auto text-xs font-normal text-muted-foreground">
                {themeLabels[theme]}
              </span>
              <ChevronRightIcon aria-hidden="true" className="size-4" />
            </MenuSubTrigger>
            <MenuSubContent>
              <MenuItem value="theme-light">
                <SunIcon aria-hidden="true" className="size-4" />
                <span>浅色</span>
                {theme === "light" && (
                  <CheckIcon aria-hidden="true" className="ms-auto size-4" />
                )}
              </MenuItem>
              <MenuItem value="theme-dark">
                <MoonIcon aria-hidden="true" className="size-4" />
                <span>深色</span>
                {theme === "dark" && (
                  <CheckIcon aria-hidden="true" className="ms-auto size-4" />
                )}
              </MenuItem>
              <MenuItem value="theme-system">
                <MonitorIcon aria-hidden="true" className="size-4" />
                <span>跟随系统</span>
                {theme === "system" && (
                  <CheckIcon aria-hidden="true" className="ms-auto size-4" />
                )}
              </MenuItem>
            </MenuSubContent>
          </MenuSub>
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
