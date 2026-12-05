import {
  Bell,
  Check,
  Globe,
  Home,
  Keyboard,
  Link,
  Lock,
  Menu,
  MessageCircle,
  Paintbrush,
  Settings,
  Video,
} from "lucide-react"

import type { SettingsSection } from "./settings-section-types"

export const settingsSections: SettingsSection[] = [
  { name: "通知", icon: Bell },
  { name: "导航", icon: Menu },
  { name: "首页", icon: Home },
  { name: "外观", icon: Paintbrush },
  { name: "消息与媒体", icon: MessageCircle },
  { name: "语言与地区", icon: Globe },
  { name: "无障碍", icon: Keyboard },
  { name: "标记为已读", icon: Check },
  { name: "音频与视频", icon: Video },
  { name: "已连接账号", icon: Link },
  { name: "隐私与可见性", icon: Lock },
  { name: "高级设置", icon: Settings },
]
