# Theme Color Without a React Effect

Researched 2026-12-08 against the installed TanStack and ui-sdk packages,
the WHATWG HTML Standard, MDN, and the Chromium and WebKit implementations.

## Conclusion

The smallest solution that keeps the ui-sdk Light/Dark/System choice is to
read `usePreference(colorScheme)` in the root document component and render a
single `<meta name="theme-color">` directly inside `<head>`.

```tsx
const { resolved } = usePreference(colorScheme)

<head>
  <HeadContent />
  <meta
    name="theme-color"
    content={resolved === "dark" ? "#000000" : "#ffffff"}
  />
</head>
```

Remove the static `theme-color` entry from `Route.head`, and remove the
separate `ThemeColor` component. This removes `useEffect` and the extra
component, but it still updates the browser UI only after hydration.

`Preferences` runs an inline script before paint, but that script only applies
the saved preference to a `data-*` attribute. It does not update `<meta>`.

## Why Not `Route.head` Alone?

TanStack Router evaluates route `head` when route matches are projected. It
does not subscribe to the ui-sdk preference store. Reading `colorScheme` inside
`Route.head` would therefore not rerun when the user changes the preference.

TanStack Router also deduplicates managed meta tags by `name` or `property`:

- `node_modules/@tanstack/react-router/src/headContentUtils.tsx:61`

That means a light/dark pair like this cannot be emitted through `head.meta`;
only one tag survives:

```tsx
{ name: "theme-color", media: "(prefers-color-scheme: light)", content: "#fff" }
{ name: "theme-color", media: "(prefers-color-scheme: dark)", content: "#000" }
```

Raw `<meta>` elements rendered directly in `<head>` are not subject to that
deduplication.

## If System-Only Theme Color Is Acceptable

The only zero-JavaScript solution that is correct before paint is a pair of
raw meta tags with `prefers-color-scheme` media queries:

```tsx
<head>
  <meta
    name="theme-color"
    media="(prefers-color-scheme: light)"
    content="#ffffff"
  />
  <meta
    name="theme-color"
    media="(prefers-color-scheme: dark)"
    content="#0a0a0a"
  />
  <HeadContent />
</head>
```

The WHATWG HTML Standard defines this media selection and the first matching
valid color algorithm:

- <https://html.spec.whatwg.org/multipage/semantics.html#meta-theme-color>
- <https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/theme-color#using_a_media_query_with_theme-color>

However, `prefers-color-scheme` reflects the operating system or user-agent
preference, not the application's explicit Light/Dark choice:

- <https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-color-scheme>

Setting `html { color-scheme: light }` does not reliably change
`matchMedia("(prefers-color-scheme: dark)")` in current Chromium.

## Why `light-dark()` Is Not a Reliable Replacement

CSS Color 5 defines `light-dark()` relative to the element color scheme, but
Chromium's theme-color extraction parses `content` through
`CSSParser::ParseColor` and requires the result to be `cssvalue::CSSColor`.
`light-dark()` is represented separately, so it is not accepted by that path.

- <https://drafts.csswg.org/css-color-5/#light-dark>
- <https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/dom/document.cc#L8437-L8469>
- <https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/css/parser/css_parser.cc#L401-L437>

## Alternative: Client-Entry Subscription

If the root document component should not call `usePreference`, the same
behavior can be implemented without a React component or effect by starting a
subscription from the client entry:

```ts
import { colorScheme } from "#/lib/color-scheme"

const themeColors = {
  dark: "#000000",
  light: "#ffffff",
} as const

function applyThemeColor() {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  )

  if (meta) {
    meta.content = themeColors[colorScheme.get().resolved]
  }
}

applyThemeColor()
const stop = colorScheme.subscribe(applyThemeColor)

if (import.meta.hot) {
  import.meta.hot.dispose(stop)
}
```

Import that module from `src/client.tsx` before hydration. This avoids React
effects and rerenders, but it is still JavaScript and still runs after the
initial HTML has been delivered.

## Server Cookie Option

A cookie-backed preference can make the server render the correct single meta
value, but it does not solve live switching by itself. The preference would
need to move from local storage to a request-scoped cookie storage, and a
client-side change would still need to rerun route head projection or update
the meta directly.

