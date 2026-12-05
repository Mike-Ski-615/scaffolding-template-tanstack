# ui-sdk React Agent Bridge in TanStack Start

Researched 2026-12-05 against the installed packages and the official ui-sdk
pages. The installed versions were:

- `@ui-sdk/react`: `0.1.0-beta.24`
- `@ui-sdk/core`: `0.1.0-beta.24`
- `@tanstack/react-start`: `1.170.0`
- `@tanstack/start-client-core`: `1.170.39`
- `@tanstack/react-router`: `1.170.46`
- React: `19.3.1`

## Conclusion

The smallest TanStack Start-specific integration is a custom client entry:

1. Put `createAgent()` and `registerTools()` in a `.client.ts` module.
2. Create `src/client.tsx`, importing that module before `hydrateRoot`.
3. Recreate Start's default hydration entry in the same file.

This is the closest equivalent to Next.js `instrumentation-client.ts`. The
client entry runs only in the browser and executes before hydration, so the
bridge can statically import browser-only code without a React hook, lazy
component, or `ClientOnly` wrapper.

```tsx
// src/client.tsx
import "#/lib/ui-agent/bridge.client"

import { StrictMode, startTransition } from "react"
import { hydrateRoot } from "react-dom/client"
import { StartClient } from "@tanstack/react-start/client"

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <StartClient />
    </StrictMode>,
  )
})
```

```ts
// src/lib/ui-agent/bridge.client.ts
import { createAgent, registerTools } from "@ui-sdk/react/agent"

export const agent = createAgent({
  allow: (step) => !step.confirm || window.confirm(step.confirm),
})

Object.assign(window, { agent })

const unregister = registerTools(agent, {
  allow: () => true,
})

if (import.meta.hot) {
  import.meta.hot.dispose(unregister)
}
```

Start automatically uses `src/client.tsx` or `src/client.ts` when present. The
entry planner resolves a user `client` entry before falling back to React
Start's default entry:

- `node_modules/@tanstack/start-plugin-core/src/planning.ts:123`
- `node_modules/@tanstack/start-plugin-core/src/resolve-entries.ts:23`
- `node_modules/@tanstack/react-start/src/default-entry/client.tsx:1`

The conservative composite boundary below remains valid when you cannot or do
not want to own the client entry:

1. Put `createAgent()` and `registerTools()` in a `.client.ts` module.
2. Load that module through `createClientOnlyFn(() => import("./bridge.client"))`.
3. Call the loader from `useEffect`, after hydration.
4. Keep the `createAgent()` instance as a module singleton.
5. Return and call the `registerTools()` cleanup function.

This composite pattern prevents all three SSR hazards:

- the client module is not evaluated in the server module graph;
- the bridge is not created during server rendering;
- the bridge cannot be rendered into HTML, so there is no hydration mismatch.

`ClientOnly + React.lazy` is appropriate when the bridge or assistant UI is a
real component that should be code-split and rendered after hydration. It is
not, by itself, an import boundary. A module-scope
`lazy(() => import("./bridge.client"))` can still leave a server-side dynamic
import edge until tree shaking removes it. Protect that loader with
`createClientOnlyFn` as well.

## What the Sources Establish

The official ui-sdk Connect an Agent page says to create the bridge once and
that it finds components already on the page and registers future ones:

- <https://ui-sdk.dev/docs/agents/connect-an-agent#create-the-bridge>

The installed copy adds that the bridge can be created "in the browser, at
startup or later" and that importing the entry alone does not start
registration:

- `node_modules/@ui-sdk/react/docs/agents.md:1671`

It also explicitly says to create the bridge in client code only in server
rendering setups:

- `node_modules/@ui-sdk/core/skills/ui-sdk/references/agent-ready.md:68`

The bridge type documentation says `createAgent()` should run before the page
renders because it hears components as they are created:

- `node_modules/@ui-sdk/core/dist/page/agent/agent.d.ts:85`

There is no conflict for this integration. `useEffect` runs after hydration,
but `createAgent()` still discovers the components already mounted when it is
created and subscribes to later ones. The bridge cannot usefully operate during
SSR because it manipulates the live page and WebMCP only exists in the browser.

The guide's `window.agent` setup is a Vite client entry example, not an SSR
entry example:

- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#initialize-the-agent>
- `node_modules/@ui-sdk/react/docs/agents.md:673`

TanStack Start treats application code as isomorphic by default:

- `node_modules/@tanstack/start-client-core/skills/start-core/execution-model/SKILL.md:23`

Therefore, a static import in a route or root component can evaluate the
agent bridge during SSR even if the rendered component would eventually be
hidden.

## Recommended Pattern

The following paths are illustrative and were not added to the application.

### 1. Protected Bridge Module

`src/lib/ui-agent/bridge.client.ts`

```ts
import {
  createAgent,
  registerTools,
  type AgentAction,
} from "@ui-sdk/react/agent"

let agent: ReturnType<typeof createAgent> | undefined

function askForConfirmation(
  step: AgentAction,
  { signal }: { signal?: AbortSignal } = {},
) {
  if (!step.confirm) return true

  if (signal?.aborted) return false

  return window.confirm(step.confirm)
}

export function startAgentBridge() {
  agent ??= createAgent({
    allow: (step, context) => askForConfirmation(step, context),
  })

  const unregister = registerTools(agent, {
    // The bridge-level allow already asks for every data-agent-confirm step.
    allow: () => true,
  })

  return { agent, unregister }
}
```

The `.client.ts` suffix is Start's import-protection convention. A server
environment that imports this file is a build violation:

- `node_modules/@tanstack/start-client-core/skills/start-core/execution-model/SKILL.md:133`
- `node_modules/@tanstack/start-plugin-core/src/import-protection/defaults.ts:22`

### 2. Protected Dynamic Loader

`src/lib/ui-agent/load-agent.ts`

```ts
import { createClientOnlyFn } from "@tanstack/react-start"

export const loadAgentBridge = createClientOnlyFn(() =>
  import("./bridge.client").then(({ startAgentBridge }) => startAgentBridge()),
)
```

`createClientOnlyFn` is a compiler boundary, not only a runtime helper. In the
client build, Start replaces the call with its inner function. In the server
build, it replaces the call with a function that throws:

- `node_modules/@tanstack/start-plugin-core/src/start-compiler/handleEnvOnly.ts:27`

This removes the dynamic import inside the function from the server output.
Start's import-protection analysis also recognizes `createClientOnlyFn(...)` as
a safe server boundary:

- `node_modules/@tanstack/start-plugin-core/src/import-protection/analysis.ts:419`
- `node_modules/@tanstack/start-plugin-core/src/import-protection/INTERNALS.md:199`

`createClientOnlyFn` is re-exported by `@tanstack/react-start`:

- `node_modules/@tanstack/react-start/src/index.ts:9`
- `node_modules/@tanstack/start-client-core/src/index.tsx:13`

### 3. Hydration-Time Bootstrap

`src/components/agent-bridge-bootstrap.tsx`

```tsx
import { useEffect } from "react"

import { loadAgentBridge } from "#/lib/ui-agent/load-agent"

export function AgentBridgeBootstrap() {
  useEffect(() => {
    let disposed = false
    let unregister: (() => void) | undefined

    void loadAgentBridge()
      .then(({ unregister: nextUnregister }) => {
        if (disposed) {
          nextUnregister()
          return
        }

        unregister = nextUnregister
      })
      .catch((error: unknown) => {
        console.error("Failed to start the ui-sdk agent bridge", error)
      })

    return () => {
      disposed = true
      unregister?.()
    }
  }, [])

  return null
}
```

Mount it once in the root document or another component that stays mounted:

```tsx
<AgentBridgeBootstrap />
```

No `ClientOnly` wrapper is needed for this side-effect-only component. Its
render result is identical on server and client (`null`), and `useEffect` does
not run during SSR. The important boundary is the protected import.

React development Strict Mode can run the effect setup and cleanup twice. The
loader should therefore be idempotent and `startAgentBridge()` should cache the
agent at module scope. Each setup may create a new WebMCP registration; each
cleanup unregisters it.

`createAgent()` has no `destroy()` method. Keep one bridge per page, and use
the cleanup returned by `registerTools()`:

- `node_modules/@ui-sdk/react/docs/agents.md:1681`
- `node_modules/@ui-sdk/react/docs/agents.md:1692`

Registration and cleanup are documented here:

- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#register-the-webmcp-tools>
- `node_modules/@ui-sdk/react/docs/agents.md:1642`

## Option Comparison

| Pattern | Prevents SSR module evaluation? | Controls render timing? | Import-protection behavior | Best use |
| --- | --- | --- | --- | --- |
| Plain `useEffect(() => import("./bridge"), [])` | Runtime yes; the effect is not called on the server | Yes, after hydration | The effect callback is not a compiler-safe boundary. A `.client` target can still be flagged because Start detects dynamic imports in effect code. | Adequate only when the target is already guaranteed browser-safe by another boundary. |
| `ClientOnly + React.lazy` | Prevents rendering SSR, but not automatically module evaluation | Yes, after hydration, with a fallback | A top-level `lazy(() => import("./bridge.client"))` can leave a dynamic import edge on the server until tree shaking removes it. Do not rely on that optimization as the safety mechanism. | Best for a real lazy-loaded assistant panel or overlay. Pair it with a protected lazy loader. |
| `createClientOnlyFn` | Yes, for code and imports inside its callback | No | Recognized by Start import protection as a safe server boundary | The correct wrapper around a dynamic bridge import. It does not replace a visibility or hydration gate. |
| `.client.ts` import protection | Prevents the protected module from entering the server graph when used correctly | No | Production build fails on a violating import; development mode mocks it by default | The final compile-time guard around the module that calls `createAgent()` and uses `window`. |

### Plain `useEffect` Dynamic Import

This is runtime-safe in the narrow sense: React does not run effects during
SSR. It also avoids hydration mismatch because the bridge produces no markup.

It is not the strongest TanStack boundary. Start's import-protection analysis
scans dynamic `import()` expressions, and `useEffect` is not one of the
recognized compiler-safe boundaries. Its safe server boundaries are
`createClientOnlyFn(...)` and `createIsomorphicFn().client(...)`:

- `node_modules/@tanstack/start-plugin-core/src/import-protection/analysis.ts:680`
- `node_modules/@tanstack/start-plugin-core/src/import-protection/INTERNALS.md:206`

Consequently, a direct effect that imports `./bridge.client` can still produce
an import-protection diagnostic. Wrapping the dynamic import in
`createClientOnlyFn` removes that ambiguity.

### `ClientOnly` + `React.lazy`

`ClientOnly` is a real hydration gate. Its server snapshot is `false`; it stays
false on the first client render and becomes true after hydration:

- `node_modules/@tanstack/react-router/src/ClientOnly.tsx:36`

TanStack Start also applies a server compiler transform that removes the
children of a recognized `<ClientOnly>` element:

- `node_modules/@tanstack/start-plugin-core/src/start-compiler/handleClientOnlyJSX.ts:20`

This makes it safe for rendered component trees. It does not make every import
in the surrounding module lazy. If a `React.lazy` declaration remains at module
scope, its dynamic import expression is still part of the server module until
tree shaking or another compiler boundary removes it.

For a lazy assistant component, protect the loader and add `Suspense`:

```tsx
import { lazy, Suspense } from "react"
import { ClientOnly } from "@tanstack/react-router"
import { createClientOnlyFn } from "@tanstack/react-start"

const loadAgentPanel = createClientOnlyFn(() =>
  import("#/features/agent/agent-panel.client"),
)

const AgentPanel = lazy(() =>
  loadAgentPanel().then(({ AgentPanel }) => ({ default: AgentPanel })),
)

function AgentPanelSlot() {
  return (
    <ClientOnly fallback={null}>
      <Suspense fallback={null}>
        <AgentPanel />
      </Suspense>
    </ClientOnly>
  )
}
```

Use this pattern for a visible assistant UI. For a bridge with no UI, the
`useEffect` bootstrap is simpler and more direct.

### `createClientOnlyFn`

`createClientOnlyFn` is the strongest function-level primitive, but it has two
limits:

- it protects the callback and the imports inside that callback, not unrelated
  top-level imports in the same module;
- it does not decide when React renders. Calling it during server render still
  throws by design.

Put package imports, `window` access, and `createAgent()` calls inside the
callback or inside the dynamically imported `.client` module.

### `.client.ts` Import Protection

`.client.*` is the strongest module-level guard. It is especially useful here
because the bridge accesses `window`, owns browser-only state, and should never
be evaluated by a route module during SSR.

The protection is compile-time rather than lazy. Renaming a file to
`.client.ts` does not make it load later. A static import from a server-rendered
route remains a disallowed import. Use `.client.ts` together with a protected
dynamic import or a protected lazy component.

The TanStack documentation calls this protection experimental and describes
the default split as production error and development mock:

- `node_modules/@tanstack/start-client-core/skills/start-core/execution-model/SKILL.md:135`

## WebMCP and `window.agent`

### When WebMCP Works

`registerTools(agent, { allow })` publishes `snapshot`, `query`, and `act`
through `document.modelContext.registerTool` when that browser API exists:

- <https://ui-sdk.dev/docs/agents/connect-an-agent#webmcp>
- `node_modules/@ui-sdk/react/docs/agents.md:1617`

It is a no-op when the API is absent:

- `node_modules/@ui-sdk/core/dist/page/agent/agent.d.ts:266`

The ui-sdk guide's practical checklist for the ChatGPT flow is:

- view the application in ChatGPT's built-in browser;
- enable site tools in the browser permissions;
- open the app as the page itself, not inside an iframe;
- confirm `typeof document.modelContext?.registerTool === "function"`.

Source:

- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#open-the-app-in-chatgpt>
- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#if-the-tools-dont-appear>
- `node_modules/@ui-sdk/react/docs/agents.md:783`

Registration should happen after the bridge exists and should keep its cleanup:

```ts
const { unregister } = startAgentBridge()

// Later, when this integration is removed or replaced.
unregister()
```

The `allow` passed to `registerTools` is required. The browser agent is not
trusted code written by the app. `registerTools` asks its `allow` after the
bridge's own `allow`. If the bridge already prompts on `step.confirm`, passing
`allow: () => true` to `registerTools` is the documented way to avoid asking
twice. If the bridge does not handle confirmations, the `registerTools` callback
must check `step.confirm` itself.

### When `window.agent` Is Practical

Assigning the bridge to `window.agent` is useful for:

- the browser console and DevTools;
- manual QA of `snapshot`, `query`, and `act`;
- page-level automation or an external controller that can evaluate JavaScript
  in the page;
- an app-owned tool loop where the browser receives a tool call and invokes the
  bridge on the page.

The official guide uses it for the console exercise and explicitly says WebMCP
calls the bridge directly:

- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#read-it-from-the-console>
- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#register-the-webmcp-tools>
- `node_modules/@ui-sdk/react/docs/agents.md:687`
- `node_modules/@ui-sdk/react/docs/agents.md:781`

`window.agent` does not create WebMCP discovery. If
`document.modelContext.registerTool` is absent, a browser agent that only speaks
WebMCP will not see the bridge just because it is on `window`.

For an app-owned model, prefer importing the singleton in the app's client-side
tool handler. Expose `window.agent` only as a deliberate debug or automation
interface. It gives any script running in the page direct access to every bridge
action, so avoid treating it as the production security boundary.

## Current Workspace Implication

The untracked file `src/lib/ui-agent/bridge.ts` currently calls `createAgent()`,
uses `window`, assigns `window.agent`, and calls `registerTools()` at module
scope. That is safe only if every import path to this file is guaranteed
client-only. In TanStack Start, a normal route or component import is not such
a guarantee.

The research recommendation would keep the bridge logic but reach it only
through a `.client` module and a `createClientOnlyFn` loader. This note does not
change that source file.

## Sources

Official ui-sdk pages:

- <https://ui-sdk.dev/docs/agents/connect-an-agent>
- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide>
- <https://ui-sdk.dev/docs/agents/connect-an-agent#create-the-bridge>
- <https://ui-sdk.dev/docs/agents/connect-an-agent#webmcp>
- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#initialize-the-agent>
- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#register-the-webmcp-tools>
- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#open-the-app-in-chatgpt>
- <https://ui-sdk.dev/docs/agents/connect-an-agent/guide#if-the-tools-dont-appear>

Installed ui-sdk sources and documentation:

- `node_modules/@ui-sdk/react/docs/agents.md`
- `node_modules/@ui-sdk/react/docs/server-rendering.md`
- `node_modules/@ui-sdk/core/dist/page/agent/agent.d.ts`
- `node_modules/@ui-sdk/core/skills/ui-sdk/references/agent-ready.md`

Installed TanStack sources and documentation:

- `node_modules/@tanstack/start-client-core/skills/start-core/execution-model/SKILL.md`
- `node_modules/@tanstack/react-start/skills/react-start/SKILL.md`
- `node_modules/@tanstack/react-start/src/index.ts`
- `node_modules/@tanstack/start-client-core/src/index.tsx`
- `node_modules/@tanstack/react-router/src/ClientOnly.tsx`
- `node_modules/@tanstack/start-plugin-core/src/start-compiler/handleClientOnlyJSX.ts`
- `node_modules/@tanstack/start-plugin-core/src/start-compiler/handleEnvOnly.ts`
- `node_modules/@tanstack/start-plugin-core/src/import-protection/analysis.ts`
- `node_modules/@tanstack/start-plugin-core/src/import-protection/defaults.ts`
- `node_modules/@tanstack/start-plugin-core/src/import-protection/INTERNALS.md`
- `node_modules/@tanstack/start-plugin-core/src/vite/import-protection-plugin/INTERNALS.md`
