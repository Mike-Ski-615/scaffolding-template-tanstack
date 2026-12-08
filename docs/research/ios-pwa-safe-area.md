# iOS Standalone PWA Safe Area

Researched 2026-12-08 against Apple and WebKit primary sources.

## Findings

WebKit's iPhone X design guidance says that with `viewport-fit=cover`,
important content must be selectively padded using `env()` safe-area
insets. The inset area is filled with the page background color, and
safe-area insets are explicitly described as not being a replacement for
normal margins.

Source:

- <https://webkit.org/blog/7929/designing-websites-for-iphone-x/>

Apple's Safari Web Content Guide says a Home Screen web application in
standalone mode has no browser URL field or bottom browser button bar; only
the status bar remains at the top. `apple-mobile-web-app-status-bar-style`
has no effect unless standalone mode is enabled. `black-translucent` is the
mode for using the whole screen.

Source:

- <https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html>

## Implications for this app

- `safe-area-inset-top` is the status bar / Dynamic Island exclusion. Important
  header content must start below it.
- `safe-area-inset-bottom` is the Home Indicator exclusion. Interactive bottom
  content such as the search field and composer must stay above it.
- Removing the bottom safe-area padding would move interactive controls into
  the Home Indicator area. Apple and WebKit guidance does not support that for
  important controls.
- The header's own `8px` padding is a normal layout margin, not a safe-area
  value. It can be reduced independently.
- `100dvh` is the appropriate app-shell height when the visible viewport can
  change. `100vh` / `100lvh` may describe a larger viewport and should not be
  substituted for a full-screen app shell without accounting for the
  difference.

## Current measurement

On the tested device:

```text
safe-area: 62px top, 34px bottom
innerHeight: 650px
visualViewport.height: 650px
100dvh: 650px
100svh: 650px
100vh / 100lvh: 699px
```

The app should therefore use `100dvh` for the shell, keep the bottom 34px
clearance for interactive controls, and reduce only the non-safe-area header
padding if the title needs to sit closer to the status bar.
