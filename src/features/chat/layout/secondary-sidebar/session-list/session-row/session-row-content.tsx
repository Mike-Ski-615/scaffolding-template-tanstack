import {
  Archive,
  ChevronRight,
  Pencil,
  Pin,
  Trash2,
} from "lucide-react";
import type { MouseEventHandler } from "react";

import UserAvatar from "#/components/auth/user-avatar";
import type { ChatSession } from "#/features/chat/sessions/session-types";
import { Link } from "@tanstack/react-router";
import { Button } from "@ui-sdk/react/button";
import {
  Menu,
  MenuContent,
  MenuContextTrigger,
  MenuItem,
  MenuItemIcon,
  MenuSeparator,
} from "@ui-sdk/react/menu";
import { cn } from "cn";

const sessionDateFormatter = new Intl.DateTimeFormat("zh-CN", {
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  month: "numeric",
});

function formatSessionDate(value: string) {
  return sessionDateFormatter.format(new Date(value));
}

type SessionContentProps = {
  active: boolean;
  controlsId: string;
  onClick: MouseEventHandler<HTMLElement>;
  onMenuAction: (value: string) => void;
  onMenuOpen: () => void;
  pending: boolean;
  session: ChatSession;
};

export default function SessionContent({
  active,
  controlsId,
  onClick,
  onMenuAction,
  onMenuOpen,
  pending,
  session,
}: SessionContentProps) {
  return (
    <Menu
      onAction={onMenuAction}
      onOpenChange={(open) => {
        if (open) {
          onMenuOpen();
        }
      }}
    >
      <MenuContextTrigger
        aria-label={`${session.title}的会话操作`}
        className="w-full"
      >
        <Button
          aria-controls={controlsId}
          aria-expanded={active}
          aria-label={`${session.title}的会话`}
          className="relative z-10 h-19 w-full gap-4"
          data-press="none"
          data-shape="xl"
          data-variant="ghost"
          onClick={onClick}
          render={
            <Link
              activeProps={{
                "data-variant": "secondary",
              }}
              draggable={false}
              onDragStart={(event) => event.preventDefault()}
              params={{ id: session.id }}
              preload="intent"
              to="/sessions/$id"
              viewTransition
            />
          }
          tabIndex={-1}
        >
          <span className="relative size-10 shrink-0">
            <UserAvatar
              aria-hidden="true"
              data-size="xl"
              user={{
                id: session.id,
                name: session.title,
                image: null,
              }}
            />

            {session.pinned && (
              <span
                aria-label="已置顶"
                className={cn(
                  "absolute -top-0.5 -left-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
                  "bg-orange-500 text-orange-950",
                )}
              >
                <Pin aria-hidden="true" className="size-2.5" />
              </span>
            )}

            {session.archived && (
              <span
                aria-label="已归档"
                className={cn(
                  "absolute -top-0.5 -right-0.5 z-10 flex size-5 items-center justify-center rounded-full ring-2 ring-background",
                  "bg-slate-500 text-white",
                )}
              >
                <Archive aria-hidden="true" className="size-2.5" />
              </span>
            )}
          </span>

          <span className="flex min-w-0 flex-1 flex-col items-start justify-center">
            <span className="flex h-5 w-full items-center">
              <span
                className="min-w-0 flex-1 truncate text-start text-sm leading-5 font-semibold text-foreground"
                title={session.title}
              >
                {session.title}
              </span>
              <span className="shrink-0 text-sm leading-5 font-medium text-muted-foreground">
                {formatSessionDate(session.updatedAt)}
              </span>
              <ChevronRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
            </span>
            <span
              className="h-5 w-full truncate text-start text-sm leading-5 font-medium text-foreground"
              title={session.description}
            >
              {session.description}
            </span>
            <span
              className="h-5 w-full truncate text-start text-sm leading-5 font-medium text-muted-foreground"
              title={session.lastMessage}
            >
              {session.lastMessage}
            </span>
          </span>
        </Button>
      </MenuContextTrigger>
      <MenuContent>
        <MenuItem disabled={pending} value="rename">
          <MenuItemIcon>
            <Pencil />
          </MenuItemIcon>
          重命名
        </MenuItem>
        <MenuItem disabled={pending} value="archive">
          <MenuItemIcon>
            <Archive />
          </MenuItemIcon>
          {session.archived ? "取消归档" : "归档"}
        </MenuItem>
        <MenuItem disabled={pending} value="pin">
          <MenuItemIcon>
            <Pin />
          </MenuItemIcon>
          {session.pinned ? "取消置顶" : "置顶"}
        </MenuItem>
        <MenuSeparator />
        <MenuItem destructive disabled={pending} value="delete">
          <MenuItemIcon>
            <Trash2 />
          </MenuItemIcon>
          删除
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
