import { cleanup } from "@testing-library/react"
import { afterEach } from "vitest"

declare global {
  var __UI_SDK_STRICT__: boolean | undefined
}

globalThis.__UI_SDK_STRICT__ = true

HTMLElement.prototype.showPopover = function () {}
HTMLElement.prototype.hidePopover = function () {}
Element.prototype.getAnimations = () => []
Element.prototype.scrollIntoView = function () {}
Element.prototype.checkVisibility = () => true
Element.prototype.getClientRects = () => [] as unknown as DOMRectList
document.elementFromPoint = () => null
document.elementsFromPoint = () => []

const getBoundingClientRect = HTMLElement.prototype.getBoundingClientRect

HTMLElement.prototype.getBoundingClientRect = function () {
  if (this.matches('[data-slot="session-swipe-actions"]')) {
    return {
      bottom: 76,
      height: 76,
      left: 0,
      right: 88,
      top: 0,
      width: 88,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect
  }

  return getBoundingClientRect.call(this)
}

globalThis.ResizeObserver ??= class {
  disconnect() {}
  observe() {}
  unobserve() {}
}

globalThis.IntersectionObserver ??= class {
  disconnect() {}
  observe() {}
  takeRecords() {
    return []
  }
  unobserve() {}
} as unknown as typeof IntersectionObserver

afterEach(cleanup)
