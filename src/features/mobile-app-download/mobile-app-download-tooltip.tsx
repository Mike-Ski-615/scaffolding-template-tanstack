
import type { ReactElement } from "react";

import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";

import MobileAppDownloadContent from "./mobile-app-download-content";

type MobileAppDownloadTooltipProps = {
  trigger: ReactElement;
};

export default function MobileAppDownloadTooltip({
  trigger,
}: MobileAppDownloadTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger render={trigger} />
      <TooltipContent
        side="top"
        sideOffset={12}
        className="w-auto flex-col gap-1.5"
      >
        <MobileAppDownloadContent />
      </TooltipContent>
    </Tooltip>
  );
}
