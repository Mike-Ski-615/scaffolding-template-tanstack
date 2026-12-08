# iOS Zoom Blur After Pinch Reset

Researched 2026-12-08 against Apple Developer documentation, WebKit blog
posts and release notes, WebKit source, and the WebKit bug tracker.

## Bottom Line

Apple and WebKit do not document this exact bug: a standalone Home Screen web
app resetting `visualViewport.scale` from about `1.25` back to `1.0`, with some
text remaining blurry for minutes while other text in the same header is sharp.

The closest primary-source evidence points to a stale composited raster or
backing-store scale problem, especially when the affected text is inside an
ancestor with `filter`, `transform`, animation/transition, or view-transition
snapshots. That is consistent with the observed asymmetry: the title and `+`
button may still be showing an old raster, while the dynamically rendered debug
text forces a fresh paint in its own area.

There is also a separate iOS 27 standalone-PWA top-edge blur bug. It affects
Home Screen web apps near the status bar and can persist, but it is not a pinch
zoom raster bug. Test whether the blur is confined to the top system edge
before treating it as this bug.

## Findings

### 1. Zoom And Raster Evidence

WebKit has a direct report of a page remaining blurry after a pinch-to-zoom
gesture returns to the original scale. It is filed against WebKitGTK, so it is
not proof for iOS, but it confirms the class of failure:

- WebKit Bug 255026, "[GTK] Page may get blurry after pinch to zoom gesture":
  <https://bugs.webkit.org/show_bug.cgi?id=255026>

WebKit also tracks stale backing-store scale and stale raster state:

- WebKit Bug 124021, "Layer contentsScale can differ between first paint and
  repaints":
  <https://bugs.webkit.org/show_bug.cgi?id=124021>
- WebKit Bug 257023, "REGRESSION (Safari 16.5): Element left in blurred state
  after animation". The report notes that scrolling, moving the mouse, or
  using Web Inspector causes a redraw and clears the blur:
  <https://bugs.webkit.org/show_bug.cgi?id=257023>

Safari 27.3 beta release notes include a relevant rendering fix:

- "Fixed an issue where content changing inside an element with a `blur()`
  filter did not properly repaint, leaving stale pixels around the edge of the
  filtered region." (186278957)
  <https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes>

The same release notes also say `WKWebView.magnification` reported the
pre-gesture scale for a few moments after pinch-to-zoom ended. That is not the
same public `visualViewport.scale` path, but it shows Safari/WebKit had
post-pinch scale-reporting and repaint issues in this area:

<https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes>

### 2. Filter, Transform, Backdrop-Filter, View Transitions

WebKit source confirms that `filter`, `backdrop-filter`, and transform-related
properties participate in stacking and compositing decisions:

- `filter` and `backdrop-filter` can create a stacking context:
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayer.cpp#L620-L635>
- `filter` is a compositing reason when the filter trigger is enabled:
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayerCompositor.cpp#L4132-L4141>
- A layer with composited descendants must composite 2D transforms, filters,
  masks, and similar effects so those effects apply to the descendants:
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayerCompositor.cpp#L4416-L4423>

WebKit bug reports show that text inside scaled or composited layers can remain
blurry or pixelated:

- WebKit Bug 27684, "Composited elements appear pixelated when scaled up using
  transform". The bug is still assigned in 2026 and includes reports of text
  and images remaining blurred after transform scaling:
  <https://bugs.webkit.org/show_bug.cgi?id=27684>
- WebKit Bug 73316, "Losing text sharpness (blur) when scaling div over a fixed
  position element (on mobile safari / webkit browser)":
  <https://bugs.webkit.org/show_bug.cgi?id=73316>
- WebKit Bug 278043, "3D Rotation on a sibling element causes text to render
  blurry (bitmap scaled)":
  <https://bugs.webkit.org/show_bug.cgi?id=278043>

`backdrop-filter` is also accelerated in WebKit source. Apple's Safari 18
release notes call out several backdrop-filter rendering fixes, which supports
treating backdrop-filter as a compositing/repaint risk, but no Apple/WebKit
source ties backdrop-filter specifically to persistent blur after pinch reset:

- WebKit CSS property metadata:
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/css/CSSProperties.json#L13920-L13940>
- Safari 18 release notes:
  <https://developer.apple.com/documentation/safari-release-notes/safari-18-release-notes>

View Transitions are also snapshot-based. Safari 27 release notes state that
view-transition snapshots could capture stale transform values for accelerated
CSS transform animations:

- <https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes>

That does not prove view transitions caused this bug, but it is primary-source
evidence that transition snapshots can be stale. If this app uses View
Transitions during the same navigation or zoom sequence, disable them in the
reproducer before changing unrelated raster workarounds.

### 3. `filter: none` Versus Removing The Class

WebKit source says `filter: none` should stop the filter from being painted and
should stop filter from being the compositing reason:

- `RenderLayer::shouldPaintWithFilters` returns `false` when the filter is
  `none`:
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayer.cpp#L1081-L1103>
- `RenderLayerBacking::updateFilters` updates the platform graphics-layer
  filters from the current computed style:
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayerBacking.cpp#L1031-L1036>
- `RenderLayerCompositor` only returns `true` for `requiresCompositingForFilters`
  when `renderer.hasFilter()` is true:
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayerCompositor.cpp#L4132-L4141>

So `filter: none` should clear the filter effect and remove the filter
compositing reason on the next style/compositing update. It does not, by
itself, guarantee that the element loses its composited layer. The same
element can remain composited for another reason such as `transform`,
`will-change`, a view-transition capture, opacity/animation, or another
ancestor effect.

Removing the filter/transition class from the DOM is therefore not required by
the CSS filter semantics alone. It can still be useful as a diagnostic because
it forces a style, animation, and compositing update, and because it removes
any stale transition state. If removing the class fixes the blur but
`filter: none` alone does not, treat that as evidence of stale layer or
animation state rather than a normal filter-painting requirement.

### 4. Standalone Home Screen Web App Blur

Apple documents standalone Home Screen behavior: Safari removes the URL field
and bottom browser bar, leaving only the status bar. `black-translucent` is for
using the full screen:

- Apple, "Configuring Web Applications":
  <https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html>

WebKit documents `viewport-fit=cover` and safe-area insets, but does not say
that `cover`, `env()` padding, `h-dvh`, or safe-area layout causes text
rasterization blur:

- WebKit, "Designing Websites for iPhone X":
  <https://webkit.org/blog/7929/designing-websites-for-iphone-x/>

There is an open WebKit bug for an iOS 27 standalone-PWA blur that is distinct
from pinch zoom:

- WebKit Bug 324438, "REGRESSION (iOS 27): PWA blurry in header/status bar":
  <https://bugs.webkit.org/show_bug.cgi?id=324438>
- WebKit Bug 329103, "iOS 27: top edge blur in Home Screen web apps covers app
  content and can't be turned off":
  <https://bugs.webkit.org/show_bug.cgi?id=329103>
- WebKit Bug 330085, "iOS 27: Home Screen web app (standalone only) draws
  scroll-edge blur over top of page content; not present in Safari tab; no
  documented opt-out":
  <https://bugs.webkit.org/show_bug.cgi?id=330085>
- WebKit Bug 332418, "iOS 27 Home Screen web apps: the top scroll edge effect
  (blur) cannot be turned off or styled by the page, and never hides in
  edge-to-edge (black-translucent) web apps":
  <https://bugs.webkit.org/show_bug.cgi?id=332418>

The detailed comment in Bug 324438 attributes the band to
`UIScrollEdgeEffect`'s `.soft` style in edge-to-edge Home Screen web apps.
That is a reporter finding in the WebKit bug, not a finalized WebKit statement,
but it is useful for diagnosis. If the blur is a fixed top band around the
status bar and is present even without zoom, this is more likely the iOS 27
scroll-edge effect than a stale text raster.

### 5. Documented Fix Versus Workaround

| Change | Primary-source status |
| --- | --- |
| Remove `filter` / `transform` from the mobile ancestor | Source-supported mitigation: WebKit source shows these can create stacking and compositing boundaries. Not documented by Apple as a fix for this exact bug. |
| `filter: none` | CSS semantics are documented in WebKit source: no filter paint and no filter compositing reason. It does not guarantee the layer is destroyed if another compositing reason remains. |
| Remove the transition/filter class from the DOM | Diagnostic/workaround. Not required by CSS filter semantics, but it forces style and compositing updates and removes stale transition state. |
| Force a repaint by toggling style, scrolling, or remounting | Workaround only. WebKit Bug 257023 shows redraw can clear a stale blurred state, but this is not an Apple/WebKit recommended fix. |
| `will-change` | Documented as an optimization hint, not a fix. WebKit source also treats it as a compositing trigger. |
| `translateZ(0)` / `translate3d(0,0,0)` | Workaround only. WebKit Bug 27684 shows transform-based layering sometimes helps and later reports say it is unreliable. |
| `-webkit-font-smoothing` | Non-standard WebKit property that changes font smoothing mode. It does not repair backing-store scale or stale layer rasters. |
| `backface-visibility: hidden` | Documented as backface visibility, not as a text-raster fix. No primary source supports it for this bug. |
| Update Safari/iOS | Legitimate compatibility action when release notes list matching repaint fixes, but only the listed build is covered by the note. |

## Recommendations

1. Split the reproducer into two cases. First pinch to `1.25` and reset to
   `1.0` with the sidebar filter/transform classes fully removed from the DOM.
   Then test with `filter: none` and `transform: none` still present. If only
   DOM removal fixes it, focus on stale compositing or transition state, not
   filter paint semantics.

2. Remove `filter` and `transform` from the mobile ancestor that contains the
   header. This is the highest-confidence app-level mitigation because WebKit
   source shows these properties can make the ancestor a compositing and
   stacking boundary for descendants.

3. Do not use `will-change` as a fix. WebKit's own documentation describes it
   as an optimization hint, and WebKit source treats it as a compositing
   trigger:
   <https://webkit.org/blog/6008/new-web-features-in-safari/>
   <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayerCompositor.cpp#L4143-L4146>

4. Do not rely on `translateZ(0)`. It is a standard transform, not documented
   by Apple/WebKit as a fix for this bug. WebKit Bug 27684 contains reports that
   `translate3D` sometimes helps and sometimes does not, and later reports say
   it became less reliable:
   <https://bugs.webkit.org/show_bug.cgi?id=27684>

5. Do not expect `-webkit-font-smoothing` to fix raster scale. WebKit's CSS
   property metadata marks it non-standard and it controls font smoothing
   mode, not composited-layer backing-store scale:
   <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/css/CSSProperties.json#L1325-L1352>

6. Forcing a repaint is a workaround, not an Apple/WebKit-documented fix.
   Bug 257023 documents that a redraw can clear a left-behind blurred state.
   Acceptable diagnostics include toggling a harmless style, scrolling the
   container, or unmounting/remounting the affected subtree, but these should
   not be the production fix unless no non-composited layout works.

7. If the blur is confined to the standalone top status-bar band, do not chase
   `visualViewport.scale` first. Compare against WebKit Bugs 324438 and 329103,
   test with the default status-bar style instead of `black-translucent`, and
   record whether the band exists before any pinch gesture.

8. Update the tested Safari/iOS version when possible. Safari 27.3 beta release
   notes include filter stale-pixel repaint and post-pinch magnification fixes,
   but those are beta notes and should not be treated as a stable shipped fix
   without checking the actual device build.

## Source List

- Apple, Configuring Web Applications:
  <https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html>
- Apple, Safari 27 release notes:
  <https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes>
- Apple, Safari 27.3 beta release notes:
  <https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes>
- Apple, Safari 18 release notes:
  <https://developer.apple.com/documentation/safari-release-notes/safari-18-release-notes>
- WebKit, Designing Websites for iPhone X:
  <https://webkit.org/blog/7929/designing-websites-for-iphone-x/>
- WebKit, New Web Features in Safari 9.1 (`will-change`):
  <https://webkit.org/blog/6008/new-web-features-in-safari/>
- WebKit CSS property metadata:
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/css/CSSProperties.json>
- WebKit rendering source:
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayer.cpp>
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayerBacking.cpp>
  <https://github.com/WebKit/WebKit/blob/main/Source/WebCore/rendering/RenderLayerCompositor.cpp>
- WebKit bugs:
  <https://bugs.webkit.org/show_bug.cgi?id=124021>
  <https://bugs.webkit.org/show_bug.cgi?id=255026>
  <https://bugs.webkit.org/show_bug.cgi?id=257023>
  <https://bugs.webkit.org/show_bug.cgi?id=27684>
  <https://bugs.webkit.org/show_bug.cgi?id=73316>
  <https://bugs.webkit.org/show_bug.cgi?id=278043>
  <https://bugs.webkit.org/show_bug.cgi?id=324438>
  <https://bugs.webkit.org/show_bug.cgi?id=329103>
  <https://bugs.webkit.org/show_bug.cgi?id=330085>
  <https://bugs.webkit.org/show_bug.cgi?id=332418>
