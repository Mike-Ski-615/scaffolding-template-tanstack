# Architecture

## Organization

The project uses feature-first organization. Routes are entry points, features
own business behavior, and shared code stays small and generic.

```text
src/routes
  File-based TanStack routes. Authentication guards and page-level composition
  belong here.

src/features
  Feature-owned layouts, state, fixtures and components. Chat and settings live
  here.

src/components/ui
  Shared, business-agnostic UI styles and primitives such as button and input
  modules.

src/components/auth
  Authentication-specific shared components such as avatars and account menus.

src/lib
  Infrastructure: auth server/client code, database access, preferences and
  agent integration.

src/schemas
  Validation schemas shared by routes and forms.

src/styles.css
  Global imports, theme tokens and cross-cutting base styles.
```

## Dependency Direction

The intended dependency direction is:

```text
routes -> features -> components/ui + lib + schemas
```

Shared UI must not import feature code. Features should not import route files.
Infrastructure code in `lib` must not depend on route presentation.

## UI Boundary

Shared UI has no product-specific nouns or behavior. A component used only by
chat stays in `features/chat`; a generic Button or Input style can live in
`components/ui`.

ui-sdk components are behavior primitives. Style them through `data-slot` and
their documented state attributes rather than generated IDs. Visual parameters
use `data-*` attributes: `data-size` for the shared `xs`-`2xl` scale,
`data-shape` for the `none`-`full` radius scale, and `data-variant` for a
component-owned visual set.

Shared sizing and radius primitives live in
`src/components/ui/tokens.module.css`; per-component modules map local
variables onto them. Business wrappers keep their own visual CSS Modules and
use `data-name` when they need a caller-owned marker. `className` is reserved
for external layout and composition.

The global stylesheet imports the ui-sdk layer, shared tokens, component
modules, and Tailwind in cascade order. See `docs/ui-sdk-styling.md` for the
token tables and examples.

## Routing

TanStack route files should remain small. Authentication checks belong in
`beforeLoad`; page assembly may render a feature layout.

The application is rooted at `/`. Persistent authenticated chrome lives in the
pathless `_app` layout route, which owns the authentication guard and
`ChatLayout`. The pathless `_auth` layout owns the shared authentication page
shell. The `/sessions/$id` route is nested under the pathless
`_conversations` group so the conversations navigation and session detail share
one route family.

The shared `<main data-slot="main">` lives inside the chat layout's scroll
container, so route changes replace only its contents. Feature pages mark their
content wrapper with `data-slot="chat-page"` and `data-panel="main"` or
`data-panel="session"`; Tailwind `:has()` variants use those markers to choose
the mobile panel while desktop keeps the full layout.

Navigation links use TanStack Router's native `activeProps`, `data-status`, and
`aria-current` behavior. Do not reintroduce manual active-item matching in the
layout. Settings remain a dialog owned by the chat feature and keep their local
section history; they are not part of the URL route tree.

Generated `src/routeTree.gen.ts` is not edited manually.

## Imports

Use `#/*` exclusively. The extra `@/*` alias was removed to prevent two names
for the same source path.

## Tests

Tests live in the independent sibling project
`../scaffolding-template-tests`. It owns its `package.json`, dependencies,
TypeScript configuration and Vitest configuration.

The test project mirrors the application source tree:

```text
scaffolding-template-tanstack/src/features/chat/sessions/session-collection.ts
scaffolding-template-tests/tests/features/chat/sessions/session-collection.test.ts
```

The test project reads application source through the `#/*` alias and defaults
its app root to `../scaffolding-template-tanstack`. `APP_ROOT` overrides that
path when needed.

## Commands

```bash
bun run dev
bun run typecheck
bun run build
bun run check
```

Tests are run from the sibling test project:

```bash
cd ../scaffolding-template-tests
bun run check
```
