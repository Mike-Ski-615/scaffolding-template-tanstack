import { useMatches } from "@tanstack/react-router"

export function useIsConversationRoute() {
  return useMatches({
    select: (matches) =>
      matches.some(
        (match) =>
          (match.staticData as { navId?: string } | undefined)?.navId ===
          "conversations"
      ),
  })
}
