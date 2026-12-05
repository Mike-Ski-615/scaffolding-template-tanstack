import { createAgent } from "@ui-sdk/react/agent"
import { act, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"

import SecondarySidebarHandle from "./secondary-sidebar-handle"
import { SecondarySidebarLayout } from "./secondary-sidebar-parts"
import { SECONDARY_SIDEBAR_OPEN_WIDTH } from "./secondary-sidebar-primitive"
import { SecondarySidebarProvider } from "./secondary-sidebar-provider"
import SecondarySidebarTrigger from "./secondary-sidebar-trigger"
import { useSecondarySidebarController } from "./use-secondary-sidebar-controller"

const agent = createAgent()

function LayoutHarness() {
  const { setWidth, width } = useSecondarySidebarController()

  return (
    <>
      <SecondarySidebarTrigger />
      <SecondarySidebarLayout
        aria-label="侧栏布局"
        width={width}
        onWidthChange={(nextWidth) => setWidth(nextWidth)}
      >
        <div>二级侧栏</div>
        <SecondarySidebarHandle />
        <div>主内容</div>
      </SecondarySidebarLayout>
    </>
  )
}

test("the sidebar primitive is named and agent-operable", async () => {
  render(
    <SecondarySidebarProvider>
      <LayoutHarness />
    </SecondarySidebarProvider>
  )

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })

  const entries = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more")

  for (const entry of entries) {
    expect(
      entry.label,
      `${entry.component} ${entry.ref} has no name`
    ).toBeTruthy()
  }

  expect(entries.map((entry) => entry.label)).toEqual(
    expect.arrayContaining(["侧栏布局", "收起二级侧边栏"])
  )

  const collapse = await agent.act({
    steps: [{ ref: "侧栏布局", action: "collapse" }],
  })
  expect(collapse.ok, collapse.error?.message).toBe(true)
  expect(
    agent.snapshot().find((entry) => entry.label === "侧栏布局")?.width
  ).toBe(0)

  const open = await agent.act({
    steps: [{ ref: "侧栏布局", action: "open" }],
  })
  expect(open.ok, open.error?.message).toBe(true)
  expect(
    agent.snapshot().find((entry) => entry.label === "侧栏布局")?.width
  ).toBe(SECONDARY_SIDEBAR_OPEN_WIDTH)

  expect(
    screen.getByRole("separator", {
      name: "调整二级侧边栏大小",
    })
  ).toBeTruthy()
})
