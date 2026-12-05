
import * as React from "react";

import SettingsMain from "@/features/settings/layout/settings-main/settings-main";
import SettingsSidebar from "@/features/settings/layout/settings-sidebar/settings-sidebar";
import { useSettingsNavigation } from "@/features/settings/navigation/use-settings-navigation";

import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog";

export function SettingsDialog({ trigger }: { trigger: React.ReactElement }) {
  return (
    <Dialog presentation="auto">
      <DialogTrigger render={trigger} />
      <DialogBackdrop />
      <SettingsDialogContent />
    </Dialog>
  );
}

function SettingsDialogContent() {
  const {
    activeSection,
    canGoBack,
    canGoForward,
    goBack,
    goForward,
    navigateToSection,
  } = useSettingsNavigation("消息与媒体");

  return (
    <DialogContent className="flex h-[min(42rem,calc(100dvh-2rem))] flex-col data-[presentation=dialog]:h-120 data-[presentation=dialog]:md:max-h-125 data-[presentation=dialog]:md:max-w-175 data-[presentation=dialog]:lg:max-w-200">
      <DialogTitle className="sr-only">设置</DialogTitle>
      <DialogDescription className="sr-only">
        自定义你的应用设置。
      </DialogDescription>

      <div className="flex min-h-0 flex-1 items-stretch">
        <SettingsSidebar
          activeSection={activeSection}
          onNavigate={navigateToSection}
        />
        <SettingsMain
          activeSection={activeSection}
          canGoBack={canGoBack}
          canGoForward={canGoForward}
          onBack={goBack}
          onForward={goForward}
        />
      </div>
    </DialogContent>
  );
}
