import { Archive, Library, MessageSquare, Puzzle } from "lucide-react";

import type { ChatNavItem } from "./navigation-types";

export const chatNavigationItems: ChatNavItem[] = [
  {
    id: "conversations",
    label: "会话",
    icon: MessageSquare,
    to: "/",
  },
  {
    id: "archive",
    label: "归档",
    icon: Archive,
    to: "/archive",
  },
  {
    id: "plugins",
    label: "插件",
    icon: Puzzle,
    to: "/plugins",
  },
  {
    id: "library",
    label: "资料库",
    icon: Library,
    to: "/library",
  },
];
