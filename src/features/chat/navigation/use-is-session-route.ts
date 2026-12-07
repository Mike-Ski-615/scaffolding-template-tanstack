import { useMatches } from "@tanstack/react-router"

export function useIsSessionRoute() {
  return useMatches({
    select: (matches) =>
      matches.some(
        (match) => match.routeId === "/_app/_conversations/sessions/$id"
      ),
  })
}
