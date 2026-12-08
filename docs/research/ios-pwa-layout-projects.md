# iOS PWA Layout Research: Primary-Source Project Comparison

Researched 2026-12-08. This report inspects source code first. Claims that
exist only in a project README, developer document, or issue are labeled as
claims rather than presented as runtime facts.

## Evidence and Access

- `Code-verified` means the behavior is present in checked-in source at the
  pinned revision linked in this report.
- `Doc claim` means a repository document asserts the behavior, but this
  review did not reproduce it on an iPhone.
- `Issue claim` means a GitHub issue or issue comment asserts the behavior.

The first clone attempts inside the sandbox failed with:

```text
Failed to connect to 127.0.0.1 port 7897 after 0 ms: Couldn't connect to server
```

The clones were retried with network access and succeeded. Piclaw's current
`runtime/web/static/classic/...` files were fetched with
`raw.githubusercontent.com`; the old paths named in its document returned
`404: Not Found`.

Snapshots:

| Source | Pinned revision |
| --- | --- |
| Homeframe | <https://github.com/BuiltByTed/homeframe/commit/87603672bfe72b2c89ecc18c4fe715cba6ddf648> |
| pwa-template | <https://github.com/aronsommer/pwa-template/commit/752267f19d23b7fe8f0d0b144decd926511cd4de> |
| pwa-test | <https://github.com/fozzedout/pwa-test/commit/f500fd1d59e1c5bb93ad3346e31d97116fbbd67f> |
| Marinara Engine | <https://github.com/Pasta-Devs/Marinara-Engine/commit/743be3a04298f1286cf2120dda72fd12ec5badc5> |
| Piclaw | <https://github.com/rcarmo/piclaw/commit/752ad0bece40417dca196d18b0175a45669324ec> |
| OpenChamber issue | <https://github.com/openchamber/openchamber/issues/2287> |

## Homeframe

Homeframe is the most explicit implementation in this set. It owns viewport
geometry, safe-area probes, keyboard tracking, and dock placement rather than
leaving those concerns to individual screens.

### Viewport and status bar

The Vite plugin emits:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-visual">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
```

`default` is the default status-bar style and is also the value Homeframe
recommends for its iOS header-blur workaround. It warns when a project selects
`black` or `black-translucent`.

Sources:

- [plugin.ts, lines 118-122](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/vite/src/plugin.ts#L118-L122)
- [plugin.ts, lines 31-52](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/vite/src/plugin.ts#L31-L52)

### Height and safe areas

The critical CSS deliberately keeps `html` and `body` in normal document flow,
sets them to `100vh`, and clips overflow:

```css
html, body {
  height: 100vh;
  min-height: 100vh;
  overflow: hidden;
  overscroll-behavior: none;
}
```

The actual app shell is a fixed descendant, not a fixed root:

```css
[data-hf-viewport] {
  position: fixed;
  top: var(--hf-layout-viewport-top);
  width: var(--hf-shell-width);
  height: var(--hf-shell-height);
  overflow: hidden;
}
```

The root variables default to `100dvh`, but the runtime writes measured
pixel values into `--hf-shell-height` and related variables. The fixed
`[data-hf-viewport]` is the shell, not the document.

Sources:

- [critical.ts, lines 14-32](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/vite/src/critical.ts#L14-L32)
- [runtime styles.css, lines 60-107](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/styles.css#L60-L107)
- [viewport.ts, lines 941-1005](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/viewport.ts#L941-L1005)

Safe areas are measured with a hidden fixed probe whose padding uses all four
`env(safe-area-inset-*)` values. The computed padding is copied into
`--hf-safe-*` variables. The header owns top padding, and the bottom dock owns
the effective bottom inset.

Sources:

- [viewport.ts, lines 514-540](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/viewport.ts#L514-L540)
- [runtime styles.css, lines 560-618](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/styles.css#L560-L618)
- [runtime styles.css, lines 984-995](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/styles.css#L984-L995)

### Keyboard and bottom docks

`ViewportDock` renders `data-hf-dock`, `data-hf-dock-placement`, and
`data-keyboard-policy`. The default policy is `avoid`. The CSS translates an
avoiding dock by `--hf-dock-keyboard-offset`; a tracking keyboard state
disables the synthetic transition so the dock follows the native keyboard
frames.

Sources:

- [shell.tsx, lines 495-525](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/react/src/shell.tsx#L495-L525)
- [runtime styles.css, lines 662-700](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/styles.css#L662-L700)

The runtime listens to `visualViewport.resize`, `visualViewport.scroll`,
window resize, orientation, pageshow, visibility, pagehide, focus, pointer, and
touch events. It captures a scroll anchor before focus, prevents WebKit's
automatic layout-viewport pan for touch focus, and restores the internal
scroller while the keyboard settles.

Sources:

- [viewport.ts, lines 208-242](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/viewport.ts#L208-L242)
- [viewport.ts, lines 244-387](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/viewport.ts#L244-L387)
- [viewport.ts, lines 642-708](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/viewport.ts#L642-L708)

`useViewport()`, `useKeyboard()`, `useSafeArea()`, and `useDisplayMode()` expose
the measured state to React. They are thin `useSyncExternalStore` adapters, not
separate measurement loops.

Source:

- [hooks.tsx, lines 24-39](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/react/src/hooks.tsx#L24-L39)

### Standalone quirk

Homeframe specifically detects the iOS `black-translucent` case where the
layout viewport is shorter than `screen.height` by exactly the top safe-area
inset. It only treats that equality as a missing installed frame, rather than
assuming every difference from `screen.height` is app-owned space.

Source:

- [viewport.ts, lines 556-580](https://github.com/BuiltByTed/homeframe/blob/87603672bfe72b2c89ecc18c4fe715cba6ddf648/packages/runtime/src/viewport.ts#L556-L580)

`Code-verified`: the implementation owns the full shell, uses `default` for
the status bar by default, keeps the document out of fixed positioning, and
uses measured visual-viewport geometry for keyboard avoidance.

## pwa-template

This is a small demonstration page, not a keyboard-heavy application.

### Viewport and status bar

The viewport explicitly enables edge-to-edge layout:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

There is no `apple-mobile-web-app-status-bar-style` meta tag and no
`apple-mobile-web-app-capable` meta tag. Installation is expressed through the
manifest with `display: "standalone"`.

Sources:

- [index.html, lines 4-15](https://github.com/aronsommer/pwa-template/blob/752267f19d23b7fe8f0d0b144decd926511cd4de/index.html#L4-L15)
- [manifest.json, lines 1-8](https://github.com/aronsommer/pwa-template/blob/752267f19d23b7fe8f0d0b144decd926511cd4de/manifest.json#L1-L8)

### Height and safe areas

The page uses `min-height: 100dvh` on `body` and applies all four safe-area
insets as padding:

```css
body {
  min-height: 100dvh;
  padding: env(safe-area-inset-top) env(safe-area-inset-right)
    env(safe-area-inset-bottom) env(safe-area-inset-left);
}
```

The `#probe` element is `position: fixed; inset: 0` and uses safe-area values
as border widths. `app.js` reads those border widths and uses a
`ResizeObserver` to update the displayed measurements.

Sources:

- [style.css, lines 33-51](https://github.com/aronsommer/pwa-template/blob/752267f19d23b7fe8f0d0b144decd926511cd4de/style.css#L33-L51)
- [style.css, lines 131-140](https://github.com/aronsommer/pwa-template/blob/752267f19d23b7fe8f0d0b144decd926511cd4de/style.css#L131-L140)
- [app.js, lines 56-88](https://github.com/aronsommer/pwa-template/blob/752267f19d23b7fe8f0d0b144decd926511cd4de/app.js#L56-L88)

There is no `visualViewport` listener, keyboard policy, fixed bottom input, or
document scroll-lock implementation. The only fixed UI is the diagnostic
probe.

`Doc claim`: the README says the installed iPhone status bar uses the `html`
background color and that the page remains within the safe area. The CSS
supports the safe-area padding, but the status-bar color claim is not
independently verified by source.

## pwa-test

This repository is an interactive probe with two viewport modes. It is useful
for comparing default and cover behavior, but its README conclusions are not
the same as source-verified iOS behavior.

### Viewport and status bar

The default document starts with:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" id="viewport-meta">
<meta name="apple-mobile-web-app-status-bar-style" id="status-bar-meta" content="default">
```

An inline script reads URL parameters and a cookie. In cover mode it replaces
the viewport with:

```html
width=device-width, height=device-height, initial-scale=1, shrink-to-fit=no,
user-scalable=no, viewport-fit=cover
```

and can replace the status-bar value with `black-translucent`.

Sources:

- [index.html, lines 5-11](https://github.com/fozzedout/pwa-test/blob/f500fd1d59e1c5bb93ad3346e31d97116fbbd67f/index.html#L5-L11)
- [index.html, lines 32-44](https://github.com/fozzedout/pwa-test/blob/f500fd1d59e1c5bb93ad3346e31d97116fbbd67f/index.html#L32-L44)

### Height, safe areas, and bottom layout

The base CSS uses percentage height:

```css
html, body {
  height: 100%;
  overflow-x: hidden;
}

#app {
  min-height: 100%;
}
```

Cover mode adds all safe-area insets to `body`:

```css
html.viewport-cover body {
  padding-top: var(--sai-top);
  padding-bottom: var(--sai-bottom);
  padding-left: var(--sai-left);
  padding-right: var(--sai-right);
}
```

The `--sai-*` variables default to `env()` and can be overridden by the
query/cookie harness. The fixed `.safe-area-debug.*` elements visualize the
four insets.

Sources:

- [style.css, lines 28-44](https://github.com/fozzedout/pwa-test/blob/f500fd1d59e1c5bb93ad3346e31d97116fbbd67f/src/style.css#L28-L44)
- [style.css, lines 397-402](https://github.com/fozzedout/pwa-test/blob/f500fd1d59e1c5bb93ad3346e31d97116fbbd67f/src/style.css#L397-L402)
- [style.css, lines 435-474](https://github.com/fozzedout/pwa-test/blob/f500fd1d59e1c5bb93ad3346e31d97116fbbd67f/src/style.css#L435-L474)

The live update code listens only to window resize, orientation, online/offline,
visibility, `matchMedia` display-mode changes, and `appinstalled`. It does not
use `visualViewport`, focus anchoring, or a fixed bottom search/input pattern.

Source:

- [main.ts, lines 622-666](https://github.com/fozzedout/pwa-test/blob/f500fd1d59e1c5bb93ad3346e31d97116fbbd67f/src/main.ts#L622-L666)

`Doc claim`: the README says iOS standalone mode is automatically edge-to-edge
without cover and that `env(safe-area-inset-*)` is wrong in standalone PWAs.
That conclusion is not proved by this source; the repository contains a probe
that lets a tester switch modes and override the values. The source itself
shows both modes, not a controlled iOS result set.

## Marinara Engine

Marinara's checked-in code is more advanced than its safe-area document in one
important respect: it combines a fixed-looking shell with a runtime
visual-viewport override on iOS.

### Viewport and status bar

The actual `packages/client/index.html` contains:

```html
<meta name="viewport"
      content="width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black">
```

The status bar is opaque `black`, not `black-translucent`. The page also has an
inline literal background color for the WKWebView backing.

Sources:

- [packages/client/index.html, lines 5-15](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/index.html#L5-L15)
- [packages/client/index.html, lines 17-25](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/index.html#L17-L25)

`Doc claim` versus source: the developer document says the viewport keeps the
default keyboard behavior and says not to add
`interactive-widget=resizes-content`. The checked-in source currently includes
`interactive-widget=resizes-content`. That is a documentation/code mismatch,
not a verified WebKit behavior claim.

Sources:

- [ios-pwa-safe-area.md, lines 23-35](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/docs/development/ios-pwa-safe-area.md#L23-L35)
- [packages/client/index.html, lines 5-8](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/index.html#L5-L8)

### Shell and safe areas

The React shell renders:

```text
mari-app mari-app-background-paint fixed inset-0 flex overflow-hidden
```

On touch-width layouts, `html` and `body` are fixed, `body` has `overflow:
hidden`, and `.mari-app` receives left and right shell insets. On iOS WebKit,
the CSS changes `body` to `position: static`, then positions `.mari-app` or
`.mari-modal` with `top: var(--mari-visual-viewport-offset-top)` and `height:
var(--mari-visual-viewport-height, 100dvh)`.

This is a scoped exception to the document's simple `fixed inset-0` statement.
The document describes the base shell class; the CSS overrides its iOS
containing block behavior.

Sources:

- [AppShell.tsx, lines 144-149](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/components/layout/AppShell.tsx#L144-L149)
- [AppShell.tsx, lines 1449-1456](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/components/layout/AppShell.tsx#L1449-L1456)
- [globals.css, lines 7503-7572](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/styles/globals.css#L7503-L7572)
- [ios-pwa-safe-area.md, lines 29-35](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/docs/development/ios-pwa-safe-area.md#L29-L35)

The side insets are read once into `--mari-safe-area-inset-left` and
`--mari-safe-area-inset-right`; shell-specific values can zero the opposite
edge after detecting the iPhone camera side. The mobile input wrappers use
`pb-3`, and sheet/panel bottom padding uses the bottom safe-area variable.

Sources:

- [globals.css, lines 7452-7478](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/styles/globals.css#L7452-L7478)
- [ChatInput.tsx, lines 1955-1961](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/components/chat/ChatInput.tsx#L1955-L1961)
- [ConversationInput.tsx, lines 2036-2043](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/components/chat/ConversationInput.tsx#L2036-L2043)

### Keyboard and visual viewport

`AppShell.tsx` listens to `visualViewport.resize`,
`visualViewport.scroll`, window resize, orientation changes,
`fullscreenchange`, and focus changes. It estimates keyboard visibility from
the difference between the stable layout viewport and the current visual
viewport, writes `--mari-visual-viewport-height` and
`--mari-visual-viewport-offset-top`, toggles
`data-mari-software-keyboard-open`, and dispatches the custom event
`marinara:chat-visual-viewport-change`.

Sources:

- [AppShell.tsx, lines 332-427](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/components/layout/AppShell.tsx#L332-L427)
- [AppShell.tsx, lines 469-502](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/components/layout/AppShell.tsx#L469-L502)

Two hooks consume that event:

- `useKeepLatestChatMessageVisible()` captures the transcript anchor on
  pointer/focus, then restores the bottom pin or the saved scroll position.
- `useKeepFocusedFieldAboveKeyboard()` scrolls internal overflow areas around
  the focused field, not the page.

Sources:

- [use-visual-viewport-chat-bottom.ts, lines 4-33](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/hooks/use-visual-viewport-chat-bottom.ts#L4-L33)
- [use-visual-viewport-chat-bottom.ts, lines 76-201](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/hooks/use-visual-viewport-chat-bottom.ts#L76-L201)
- [use-keep-focused-field-above-keyboard.ts, lines 20-94](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/hooks/use-keep-focused-field-above-keyboard.ts#L20-L94)

`ChatInput.tsx` and `ConversationInput.tsx` deliberately skip their local
`scrollIntoView` path on iOS WebKit and defer to the central hook.

Sources:

- [ChatInput.tsx, lines 1939-1953](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/components/chat/ChatInput.tsx#L1939-L1953)
- [ConversationInput.tsx, lines 1911-1925](https://github.com/Pasta-Devs/Marinara-Engine/blob/743be3a04298f1286cf2120dda72fd12ec5badc5/packages/client/src/components/chat/ConversationInput.tsx#L1911-L1925)

`Code-verified`: Marinara uses an opaque `black` status bar, safe-area side
variables, a measured visual viewport, and internal scroll anchoring. Its
document's claim that `black-translucent` makes the bottom safe area
impossible to cover is a project claim, not a proof that all opaque/translucent
choices behave the same on every iOS version.

## Piclaw

Piclaw has both a detailed document and a current implementation. The document
is useful, but its file map is stale.

### Viewport and status bar

The current source emits:

```html
<meta id="piclaw-viewport" name="viewport"
      content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
```

The inline pre-CSS script sets `--app-height: 100vh` in standalone mode before
the bundle stylesheet loads.

Sources:

- [runtime/web/static/classic/index.html, lines 28-35](https://github.com/rcarmo/piclaw/blob/752ad0bece40417dca196d18b0175a45669324ec/runtime/web/static/classic/index.html#L28-L35)
- [runtime/web/static/classic/index.html, lines 104-126](https://github.com/rcarmo/piclaw/blob/752ad0bece40417dca196d18b0175a45669324ec/runtime/web/static/classic/index.html#L104-L126)

### Height, safe areas, and scrolling

The base stylesheet uses `--app-height: 100dvh` as the browser default and
keeps `body` in normal flow:

```css
html { --app-height: 100dvh; }
body {
  height: var(--app-height, 100dvh);
  min-height: var(--app-height, 100dvh);
  overflow: hidden;
  overscroll-behavior: none;
}
#app {
  height: var(--app-height, 100dvh);
  overflow: hidden;
}
```

The editor pane and container also use `var(--app-height)` and apply
`env(safe-area-inset-top)`. A separate iPhone standalone compose inset is
applied to `.container` with
`--iphone-standalone-compose-safe-area-bottom`.

Sources:

- [runtime/web/static/classic/css/base.css, lines 215-255](https://github.com/rcarmo/piclaw/blob/752ad0bece40417dca196d18b0175a45669324ec/runtime/web/static/classic/css/base.css#L215-L255)
- [runtime/web/static/classic/css/editor.css, lines 1113-1132](https://github.com/rcarmo/piclaw/blob/752ad0bece40417dca196d18b0175a45669324ec/runtime/web/static/classic/css/editor.css#L1113-L1132)

### Keyboard and viewport events

`mobile-viewport.ts` is restricted to mobile iOS standalone mode. It:

- measures safe-area insets with a hidden DOM probe and falls back to
  `offsetHeight`;
- estimates an iPhone standalone bottom inset from the `screen.height` minus
  visual-viewport gap;
- returns `visualViewport.height` while the keyboard is active;
- writes `100vh` while the keyboard is closed;
- listens to window focus, pageshow, resize, orientationchange,
  `visibilitychange`, document focusin/focusout, and visualViewport
  resize/scroll;
- resets scroll immediately and again after 16, 50, 100, and 200 ms on focusin,
  and after 16, 50, and 100 ms on focusout.

Sources:

- [mobile-viewport.ts, lines 46-88](https://github.com/rcarmo/piclaw/blob/752ad0bece40417dca196d18b0175a45669324ec/runtime/web/src/ui/mobile-viewport.ts#L46-L88)
- [mobile-viewport.ts, lines 114-247](https://github.com/rcarmo/piclaw/blob/752ad0bece40417dca196d18b0175a45669324ec/runtime/web/src/ui/mobile-viewport.ts#L114-L247)
- [mobile-viewport.ts, lines 249-378](https://github.com/rcarmo/piclaw/blob/752ad0bece40417dca196d18b0175a45669324ec/runtime/web/src/ui/mobile-viewport.ts#L249-L378)

The document says the same strategy is a normal-flow root plus focus-driven
scroll reset, which matches the current code. The document's file map is stale:
it names `runtime/web/static/index.html` and
`runtime/web/static/css/base.css`; the current files are under
`runtime/web/static/classic/`.

Sources:

- [docs/PWA.md, lines 9-18](https://github.com/rcarmo/piclaw/blob/752ad0bece40417dca196d18b0175a45669324ec/docs/PWA.md#L9-L18)
- [docs/PWA.md, lines 500-519](https://github.com/rcarmo/piclaw/blob/752ad0bece40417dca196d18b0175a45669324ec/docs/PWA.md#L500-L519)

`Code-verified`: Piclaw's current implementation does use `100dvh` as the
default, `100vh` in standalone, a normal-flow body, safe-area probes, and
aggressive focus-driven scroll reset. The document's claim that
`black-translucent` is required to obtain safe-area values is not established
by the source and conflicts with the opaque-status-bar choices in Homeframe and
Marinara.

## OpenChamber Issue 2287

Issue 2287 is titled `[Bug] iOS PWA bottom gap cuts off the message box`. The
reporter says the gap occurs with:

1. `apple-mobile-web-app-status-bar-style=black-translucent`
2. `viewport-fit=cover`
3. `html, body { height: 100% }` from Tailwind `h-full`

The reporter's proposed fix is to set the root elements to `100vh` while
leaving inner containers on `100dvh`/`h-full`.

Source:

- [OpenChamber issue 2287](https://github.com/openchamber/openchamber/issues/2287)

The issue was closed as completed on 2026-10-03. A bot comment reported a
reproduction and named `packages/web/index.html`, `mobile.html`, and
`mini-chat.html` as having the same `h-full` pattern. The current main branch
still contains `<html class="h-full">`, `<body class="h-full ...">`, and
`<div id="root" class="h-full">` in those files. The main `index.html` also has
an `#initial-loading` element with `height: 100vh`, but that is not a root
height override.

Sources:

- [current index.html, lines 1-6](https://github.com/openchamber/openchamber/blob/4c76ed552de8bb590c0cf5183e5321f25a3f9928/packages/web/index.html#L1-L6)
- [current index.html, lines 460-479](https://github.com/openchamber/openchamber/blob/4c76ed552de8bb590c0cf5183e5321f25a3f9928/packages/web/index.html#L460-L479)
- [current mobile.html, lines 1-6](https://github.com/openchamber/openchamber/blob/4c76ed552de8bb590c0cf5183e5321f25a3f9928/packages/web/mobile.html#L1-L6)
- [current mobile.html, lines 68-70](https://github.com/openchamber/openchamber/blob/4c76ed552de8bb590c0cf5183e5321f25a3f9928/packages/web/mobile.html#L68-L70)
- [current mini-chat.html, lines 1-6](https://github.com/openchamber/openchamber/blob/4c76ed552de8bb590c0cf5183e5321f25a3f9928/packages/web/mini-chat.html#L1-L6)
- [current mini-chat.html, lines 72-74](https://github.com/openchamber/openchamber/blob/4c76ed552de8bb590c0cf5183e5321f25a3f9928/packages/web/mini-chat.html#L72-L74)

`Issue claim`: the bottom-gap cause and the `100vh` root fix are issue claims,
not independently reproduced in this review. The current source does confirm
that the `h-full` root pattern is still present.

## Comparison

| Project | Viewport and status bar | Height strategy | Top and bottom safe areas | Keyboard / visualViewport | Fixed bottom or search | Scroll lock | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Homeframe | `viewport-fit=cover`, `interactive-widget=resizes-visual`; status style defaults to `default` | `html/body` at `100vh`; fixed shell uses measured `--hf-shell-height`; CSS fallback is `100dvh` | Fixed probe measures all four `env()` values; header pads top; dock uses `--hf-effective-safe-bottom` | `visualViewport` resize/scroll, focus guards, anchor restoration, RAF settling | `ViewportDock` with `data-keyboard-policy=avoid`; transform-only dock movement | Root `overflow:hidden`, `overscroll-behavior:none`, explicit internal scroller | Strong code verification |
| pwa-template | `viewport-fit=cover`; no Apple status-bar meta; manifest standalone | `body { min-height:100dvh }` | Body padding for all four insets; fixed `#probe` uses safe-area borders | None | No fixed bottom input; only diagnostic fixed probe | No document lock beyond normal page layout | Code plus README claims |
| pwa-test | Default viewport without cover and status `default`; query/cookie mode can switch to cover and `black-translucent` | `html/body` at `100%`; `#app` `min-height:100%` | Cover mode body padding; `--sai-*` values can be overridden | Window resize and display-mode logging only; no `visualViewport` | No fixed bottom input; fixed safe-area debug overlays | No explicit lock | Test harness; README conclusions are claims |
| Marinara Engine | `viewport-fit=cover` plus actual `interactive-widget=resizes-content`; status `black` | Fixed shell class; on iOS body becomes static and app/modal use measured visual-viewport height with `100dvh` fallback | Side safe-area variables; input `pb-3`; sheets use bottom safe-area variable | `visualViewport` resize/scroll, focusin/focusout, RAF geometry; custom event feeds two hooks | Bottom chat input is flex content; popups use `bottom-full`; no separate footer search | Mobile body overflow hidden; iOS surfaces follow visual viewport; internal scroll anchors | Code verified; doc has a direct mismatch |
| Piclaw | `viewport-fit=cover`, max scale/user-scalable disabled; `black-translucent` | `100dvh` browser default; `100vh` standalone override before CSS; body normal flow | DOM-probe safe-area measurement; top padding in editor/container; iPhone compose bottom inset | `visualViewport` resize/scroll, focusin/focusout, page/resize/orientation events, staggered scroll reset | Compose area is the bottom concern; `.container` gets the iPhone standalone inset | `overflow:hidden`, overscroll none, explicit scroll resets | Code verified; file map and some causal claims are stale or unproven |
| OpenChamber issue 2287 | Issue uses `black-translucent` plus `viewport-fit=cover`; current index also has `interactive-widget=resizes-content` | Issue claims `h-full` roots cause a bottom gap; current files still use `h-full` roots | Issue mentions `env(safe-area-inset-bottom)` already exists inside the app | Not addressed in the issue body | Bottom message input is the failing control | Not addressed | Issue claim; current source pattern confirmed |

## Recommendations for This TanStack Start App

The current app has four relevant facts:

- `src/routes/__root.tsx:20-40` already uses `viewport-fit=cover`,
  `apple-mobile-web-app-capable=yes`, and status-bar style `default`.
- `src/styles.css:165-183` sets `html` and `body` to `height:100%` with
  `overflow:clip` and `overscroll-behavior:none`.
- `src/features/chat/layout/chat-layout.tsx:64-70` applies `safe-frame` and
  `h-dvh` to the main shell.
- `src/features/chat/layout/secondary-sidebar/footer/secondary-sidebar-footer.tsx:45-61`
  places the search and mobile navigation in the bottom footer.

At this revision, `safe-frame` appears only in
`src/features/chat/layout/chat-layout.tsx:67` and `src/routes/_auth.tsx:20`.
No declaration was found in `src`, installed packages, or the checked-in
source tree. Treat it as inert unless a build-time plugin outside this checkout
defines it.

### 1. Keep `viewport-fit=cover`, but make the safe frame explicit

Do not replace `cover` with the pwa-test default mode. This app intentionally
uses an edge-to-edge shell and already has an internal scroller.

Define the top and bottom ownership explicitly:

```css
[data-slot="sidebar-wrapper"] {
  box-sizing: border-box;
  min-height: 0;
  padding-top: env(safe-area-inset-top, 0px);
  padding-bottom: env(safe-area-inset-bottom, 0px);
}
```

If the top status-bar area should be painted by the app, paint an opaque
header backing behind that padding. Do not add `backdrop-filter`, `filter`, or
`will-change` to the mobile shell or header while diagnosing the top blur.

Keep the status-bar style at `default` unless the visual design requires an
opaque `black` bar. Do not switch to `black-translucent` to fix the bottom
overflow. Homeframe's default and Marinara's `black` are both more conservative
choices for a shell with a bottom input; Piclaw's translucent implementation
needs a larger compensation system.

### 2. Keep the shell stable and move only the footer

The current `h-dvh` shell is the layout viewport height. On iOS the software
keyboard usually changes the visual viewport, not `dvh`, so the bottom footer
can remain underneath the keyboard even when the page itself has no document
scroll.

Use a central viewport hook in the chat layout. It should:

- listen to `visualViewport.resize` and `visualViewport.scroll`;
- listen to `focusin`, `focusout`, `pageshow`, and `visibilitychange`;
- calculate `layoutHeight = document.documentElement.clientHeight`;
- calculate `visibleBottom = visualViewport.offsetTop + visualViewport.height`;
- calculate `keyboardOverlap = max(0, layoutHeight - visibleBottom)`;
- treat only a meaningful overlap as an open keyboard, for example
  `overlap > 120` or `overlap / layoutHeight > 0.18`;
- write `--keyboard-overlap` and a `data-keyboard-open` attribute on the root;
- reset `window.scrollTo(0, 0)` after focus/blur only when the page is at
  normal zoom and the user is not scrolling.

Then keep the shell height fixed and move the footer:

```css
[data-slot="secondary-footer"] {
  flex: 0 0 auto;
  padding-bottom: max(0.5rem, env(safe-area-inset-bottom, 0px));
}

[data-keyboard-open] [data-slot="secondary-footer"] {
  transform: translate3d(0, calc(-1 * var(--keyboard-overlap)), 0);
}
```

Also add a bottom scroll allowance to the session list so the last row can
clear the footer:

```css
[data-slot="secondary-sidebar"] [data-slot="session-list"] {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scroll-padding-bottom: calc(var(--secondary-footer-height, 0px) +
    env(safe-area-inset-bottom, 0px));
}
```

This is the closest fit to Homeframe's dock policy and avoids resizing the
entire chat shell while the keyboard animates. If the app later adds a
composer dock, use the same overlap variable rather than a second keyboard
listener.

### 3. Separate focus scrolling from document scrolling

For the footer search input, prefer:

```ts
input.focus({ preventScroll: true })
```

as a starting point, then let the central viewport hook reveal the footer.
Do not call `scrollIntoView` on the page from the input event. Scroll only the
session list or another explicit internal overflow container. This follows
Marinara's `useKeepFocusedFieldAboveKeyboard()` and Homeframe's
`useRevealFocusedControl()` pattern.

If focus still pans the visual viewport, the correction belongs in the same
central hook, not in the search component. Reset only the document viewport;
do not reset an internal scroller that the user intentionally moved.

### 4. Diagnose the top blur separately from keyboard overflow

The current top bar has an opaque `bg-background` class and no
`backdrop-filter` in the checked-in layout. The sidebar's `filter` and
`transform` classes are `md:`-only, so they should not be the first suspect on
a mobile width. The root `view-transition` rules also disable the root
animation, but the token composer and chat heading still use named view
transitions.

Use this order:

1. Define the missing safe-frame top padding and verify the header background
   paints behind it.
2. Confirm the installed PWA is using `default` or `black`, not
   `black-translucent`.
3. Remove any mobile `filter`, `backdrop-filter`, or transform from the shell
   and header.
4. Test with the root view transition disabled and with the token/chat named
   transitions disabled.
5. Reinstall the Home Screen app after changing the status-bar meta tag.

If the blur is still a fixed band over the status-bar edge with no CSS
compositing trigger, treat it as an iOS/WebKit scroll-edge effect. It is not
reliably fixed by changing `dvh`, `vh`, or safe-area padding. Do not add a
`translateZ(0)` or `will-change` workaround to the shell.

### 5. Standalone checklist

- Keep `navigator.standalone` as the primary iOS standalone signal and use
  `matchMedia("(display-mode: standalone)")` as a fallback.
- Keep `html` and `body` out of `position: fixed`.
- Keep the document non-scrollable and put all scrolling in explicit regions.
- Use `100dvh` as the browser fallback, but do not assume it changes when the
  iOS keyboard opens.
- Recheck the shell after force-quit, background/resume, orientation change,
  keyboard open/close, and a fresh Add to Home Screen install.
- Test both `default` and `black` status-bar styles on a real iPhone before
  considering `black-translucent`.

