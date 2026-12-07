import type { LucideIcon } from "lucide-react";

export type ChatNavItem = {
  id: string;
  label: string;
  icon: LucideIcon;
  to:
    | "/"
    | "/archive"
    | "/plugins"
    | "/library";
};
