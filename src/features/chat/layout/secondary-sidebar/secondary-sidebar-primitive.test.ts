import { mount } from "@ui-sdk/core/testing"
import { expect, test } from "vitest"

import { secondarySidebarLayout } from "./secondary-sidebar-primitive"

const markup = `
  <root aria-label="侧栏布局">
    <divider aria-label="调整二级侧边栏大小"></divider>
  </root>
`

test("the divider uses the collapsed/open keyboard model only", async () => {
  const view = mount(secondarySidebarLayout, {}, markup)

  try {
    const divider = view.part("divider")!

    divider.focus()
    await view.keys("Enter")
    expect(view.state.width).toBe(0)
    expect(view.root.getAttribute("data-collapsed")).toBe("")

    await view.keys("ArrowRight")
    expect(view.state.width).toBe(320)

    await view.keys("ArrowRight")
    expect(view.state.width).toBe(320)

    await view.keys("ArrowLeft")
    expect(view.state.width).toBe(0)
  } finally {
    view.unmount()
  }
})
