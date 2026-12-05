import type { LucideIcon } from "lucide-react"

export type SettingsSectionName =
  | "通知"
  | "导航"
  | "首页"
  | "外观"
  | "消息与媒体"
  | "语言与地区"
  | "无障碍"
  | "标记为已读"
  | "音频与视频"
  | "已连接账号"
  | "隐私与可见性"
  | "高级设置"

export type SettingsSection = {
  name: SettingsSectionName
  icon: LucideIcon
}
