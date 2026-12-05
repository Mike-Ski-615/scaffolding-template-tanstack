import * as React from "react"

import type { SettingsSectionName } from "./settings-section-types"

type SettingsNavigationState = {
  entries: SettingsSectionName[]
  index: number
}

export function useSettingsNavigation(initialSection: SettingsSectionName) {
  const [navigation, setNavigation] = React.useState<SettingsNavigationState>({
    entries: [initialSection],
    index: 0,
  })

  const activeSection = navigation.entries[navigation.index]
  const canGoBack = navigation.index > 0
  const canGoForward = navigation.index < navigation.entries.length - 1

  function navigateToSection(section: SettingsSectionName) {
    setNavigation((current) => {
      if (current.entries[current.index] === section) {
        return current
      }

      const entries = [
        ...current.entries.slice(0, current.index + 1),
        section,
      ]

      return { entries, index: entries.length - 1 }
    })
  }

  function goBack() {
    setNavigation((current) => ({
      ...current,
      index: Math.max(0, current.index - 1),
    }))
  }

  function goForward() {
    setNavigation((current) => ({
      ...current,
      index: Math.min(current.entries.length - 1, current.index + 1),
    }))
  }

  return {
    activeSection,
    canGoBack,
    canGoForward,
    goBack,
    goForward,
    navigateToSection,
  }
}
