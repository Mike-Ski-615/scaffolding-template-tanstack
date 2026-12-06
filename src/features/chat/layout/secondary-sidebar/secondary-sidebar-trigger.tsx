
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";

import { Button } from "@ui-sdk/react/button";

import { useSecondarySidebarController } from "./use-secondary-sidebar-controller";

export default function SecondarySidebarTrigger() {
  const { open, toggleSidebar } = useSecondarySidebarController();

  return (
    <Button
      data-name="secondary-sidebar-trigger"
      onClick={toggleSidebar}
      aria-expanded={open}
      aria-label={open ? "收起二级侧边栏" : "展开二级侧边栏"}
      data-icon="true"
      data-variant="ghost"
    >
      {open ? <PanelLeftClose /> : <PanelLeftOpen />}
    </Button>
  );
}
