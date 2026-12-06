import type { SettingsSectionName } from "#/features/settings/navigation/settings-section-types"

import SettingsMainHeader from "./settings-main-header"

type SettingsMainProps = {
  activeSection: SettingsSectionName
  canGoBack: boolean
  canGoForward: boolean
  onBack: () => void
  onForward: () => void
}

export default function SettingsMain({
  activeSection,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
}: SettingsMainProps) {
  return (
    <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
      <SettingsMainHeader
        activeSection={activeSection}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onBack={onBack}
        onForward={onForward}
      />

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 pt-0">
        {Array.from({ length: 10 }, (_, index) => (
          <div
            key={index}
            className="aspect-video max-w-3xl rounded-xl bg-muted/50"
          />
        ))}
      </div>
    </main>
  )
}
