import { mount } from "@ui-sdk/core/testing"
import { expect, test } from "vitest"

import { sessionSwipe } from "./session-swipe-actions"

const markup = `
  <root aria-label="会话列表">
    <row value="a">
      <content><button type="button">打开 A</button></content>
      <actions id="a-start" row="a" side="start">
        <button tabindex="-1" type="button">重命名 A</button>
      </actions>
      <actions id="a-end" row="a" side="end">
        <button tabindex="-1" type="button">删除 A</button>
      </actions>
    </row>
  </root>
`

test("arrow keys open actions, Escape closes them, and focus returns", async () => {
  const view = mount(sessionSwipe, {}, markup)

  try {
    const contentButton = view
      .part("content")
      ?.querySelector<HTMLButtonElement>("button")
    const startActions = view.part("actions", "a-start")
    const endActions = view.part("actions", "a-end")

    expect(contentButton).toBeDefined()
    expect(startActions?.hasAttribute("inert")).toBe(true)
    expect(endActions?.hasAttribute("inert")).toBe(true)

    contentButton?.focus()
    await view.keys("ArrowRight")

    expect(view.state.open).toEqual({ key: "a", side: "start" })
    expect(startActions?.hasAttribute("inert")).toBe(false)
    expect(document.activeElement?.textContent).toBe("重命名 A")

    await view.keys("Escape")

    expect(view.state.open).toBeNull()
    expect(document.activeElement).toBe(contentButton)
  } finally {
    view.unmount()
  }
})

test("a horizontal pointer drag opens the end actions", async () => {
  const originalRect = HTMLElement.prototype.getBoundingClientRect

  HTMLElement.prototype.getBoundingClientRect = function () {
    const width = this.matches('[data-slot="session-swipe-actions"]') ? 88 : 320

    return {
      bottom: 76,
      height: 76,
      left: 0,
      right: width,
      top: 0,
      width,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect
  }

  const view = mount(sessionSwipe, {}, markup)

  try {
    await view.drag(view.part("row", "a")!, { by: { x: -70, y: 0 } })
    await view.settle()

    expect(view.state.open).toEqual({ key: "a", side: "end" })
    expect(view.part("actions", "a-end")?.hasAttribute("inert")).toBe(false)
    expect(view.part("actions", "a-start")?.hasAttribute("inert")).toBe(true)
  } finally {
    view.unmount()
    HTMLElement.prototype.getBoundingClientRect = originalRect
  }
})

test("the row leaves vertical scrolling and receives horizontal swipes", () => {
  const view = mount(sessionSwipe, {}, markup)

  try {
    expect(view.part("row", "a")?.style.touchAction).toBe("pan-y")
  } finally {
    view.unmount()
  }
})
