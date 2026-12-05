import { Archive, Library, MessageSquare, Puzzle } from "lucide-react"

import type { ChatNavItem } from "./navigation-types"

export const chatNavigationItems: ChatNavItem[] = [
  {
    id: "conversations",
    label: "会话",
    icon: MessageSquare,
  },
  {
    id: "archive",
    label: "归档",
    icon: Archive,
  },
  {
    id: "plugins",
    label: "插件",
    icon: Puzzle,
  },
  {
    id: "library",
    label: "资料库",
    icon: Library,
  },
]
