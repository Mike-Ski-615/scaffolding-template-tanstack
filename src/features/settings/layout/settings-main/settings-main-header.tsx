
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { SettingsSectionName } from "@/features/settings/navigation/settings-section-types";

import { Button } from "@ui-sdk/react/button";

type SettingsMainHeaderProps = {
  activeSection: SettingsSectionName;
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
};

export default function SettingsMainHeader({
  activeSection,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
}: SettingsMainHeaderProps) {
  return (
    <header className="flex h-12 shrink-0 items-center gap-1 px-4 pr-14">
      <Button
        type="button"
        aria-label="后退"
        data-icon="true"
        data-size="sm"
        data-variant="ghost"
        disabled={!canGoBack}
        onClick={onBack}
      >
        <ChevronLeft />
      </Button>
      <Button
        type="button"
        aria-label="前进"
        data-icon="true"
        data-size="sm"
        data-variant="ghost"
        disabled={!canGoForward}
        onClick={onForward}
      >
        <ChevronRight />
      </Button>
      <h2 className="ml-2 truncate text-sm leading-5 font-semibold">
        {activeSection}
      </h2>
    </header>
  );
}
