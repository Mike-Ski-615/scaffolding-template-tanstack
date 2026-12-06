# TanStack Chat Scaffold

A TanStack Start application with Better Auth, Drizzle, Tailwind CSS and
ui-sdk.

## Requirements

- Bun
- PostgreSQL-compatible database
- The environment variables listed in `.env`

## Development

```bash
bun install
bun run dev
```

The development server runs at `http://localhost:3000`.

## Validation

```bash
bun run typecheck
bun run build
bun run check
```

`bun run check` runs type checking and the production build.

## Project Structure

```text
src/
  components/       Shared components and non-business UI
  features/         Feature-owned screens, state and layout
  lib/              Auth, database, preferences and infrastructure
  routes/           TanStack file routes and route guards
  schemas/          Shared validation schemas
  styles.css        Global imports and design tokens
docs/
  architecture.md   Project boundaries and organization rules
```

Tests live in the independent sibling project
`../scaffolding-template-tests`, with its own package and Vitest setup.

Use the single path alias `#/*`, for example:

```ts
import { Button } from "@ui-sdk/react/button"
import { ChatLayout } from "#/features/chat/layout/chat-layout"
```

Do not add a second alias for the same source tree.

## UI Layers

- `src/components/ui` contains shared, business-agnostic UI styles and
  primitives.
- `src/features/*` owns feature-specific components, state and layouts.
- Route files stay thin: guard, load data and assemble feature screens.
- Tests stay in the independent test project and mirror their source path.

See [docs/architecture.md](docs/architecture.md) for the detailed rules.
