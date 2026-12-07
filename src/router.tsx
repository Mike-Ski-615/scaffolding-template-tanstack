import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { createSessionStore } from '#/features/chat/sessions/session-collection'
import { sessionFixtures } from '#/features/chat/sessions/session-fixtures'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const sessionStore = createSessionStore(sessionFixtures)
  const router = createTanStackRouter({
    routeTree,
    context: { sessionStore },
    scrollRestoration: true,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    defaultNotFoundComponent: () => <div>404</div>,
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
