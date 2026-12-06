import type { LucideIcon } from "lucide-react";

export type ChatNavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  to:
    | "/authenticated"
    | "/authenticated/archive"
    | "/authenticated/plugins"
    | "/authenticated/library";
};
