import { useCallback } from "react";

import { SECONDARY_SIDEBAR_OPEN_WIDTH } from "./secondary-sidebar-primitive";
import { useSecondarySidebarContext } from "./secondary-sidebar-provider";

export function useSecondarySidebarController() {
  const { open, setWidth, width } = useSecondarySidebarContext();

  const openSidebar = useCallback(() => {
    setWidth(SECONDARY_SIDEBAR_OPEN_WIDTH);
  }, [setWidth]);

  const toggleSidebar = useCallback(() => {
    setWidth((currentWidth) =>
      currentWidth === 0 ? SECONDARY_SIDEBAR_OPEN_WIDTH : 0,
    );
  }, [setWidth]);

  return {
    open,
    openSidebar,
    setWidth,
    toggleSidebar,
    width,
  };
}
