
import { PanelLeftIcon } from "lucide-react";

import { Button } from "@ui-sdk/react/button";

import { useSecondarySidebarController } from "./use-secondary-sidebar-controller";

export default function SecondarySidebarTrigger() {
  const { toggleSidebar } = useSecondarySidebarController();

  return (
    <Button
      data-slot="secondary-sidebar-trigger"
      onClick={toggleSidebar}
      aria-label="切换二级侧边栏"
    >
      <PanelLeftIcon />
    </Button>
  );
}
