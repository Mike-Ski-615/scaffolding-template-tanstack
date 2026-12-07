import { useMatches } from "@tanstack/react-router"

export function useNavLabel(fallback = "会话") {
  return useMatches({
    select: (matches) => {
      for (let index = matches.length - 1; index >= 0; index -= 1) {
        const label = (
          matches[index]?.staticData as { navLabel?: string } | undefined
        )?.navLabel

        if (label) {
          return label
        }
      }

      return fallback
    },
  })
}
