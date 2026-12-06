import { readFileSync } from "node:fs"
import { resolve } from "node:path"

import { Button } from "@ui-sdk/react/button"
import { createAgent } from "@ui-sdk/react/agent"
import { act, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { LoaderCircleIcon, LogInIcon } from "lucide-react"
import { expect, test, vi } from "vitest"

const agent = createAgent()
const buttonStyles = readFileSync(
  resolve(process.cwd(), "src/components/ui/button.module.css"),
  "utf8"
)

test("the button style contract covers every button state", () => {
  expect(buttonStyles).toContain('[data-slot="button"]')
  expect(buttonStyles).toContain('[data-slot="alert-dialog-close"]')
  expect(buttonStyles).toContain('[data-slot="dialog-close"]')
  expect(buttonStyles).toContain('[data-size="xs"]')
  expect(buttonStyles).toContain('[data-size="sm"]')
  expect(buttonStyles).toContain('[data-size="md"]')
  expect(buttonStyles).toContain('[data-size="lg"]')
  expect(buttonStyles).toContain('[data-variant="default"]')
  expect(buttonStyles).toContain('[data-variant="solid"]')
  expect(buttonStyles).toContain('[data-variant="outline"]')
  expect(buttonStyles).toContain('[data-variant="secondary"]')
  expect(buttonStyles).toContain('[data-variant="soft"]')
  expect(buttonStyles).toContain('[data-variant="ghost"]')
  expect(buttonStyles).toContain('[data-variant="link"]')
  expect(buttonStyles).toContain('[data-variant="destructive"]')
  expect(buttonStyles).toContain('[data-shape="square"]')
  expect(buttonStyles).toContain('[data-shape="sm"]')
  expect(buttonStyles).toContain('[data-shape="md"]')
  expect(buttonStyles).toContain('[data-shape="lg"]')
  expect(buttonStyles).toContain('[data-shape="pill"]')
  expect(buttonStyles).toContain('[data-shape="circle"]')
  expect(buttonStyles).toContain('[data-block]')
  expect(buttonStyles).toContain('[data-selected]')
  expect(buttonStyles).toContain('[data-elevation="md"]')
  expect(buttonStyles).toContain("[data-icon-only]")
  expect(buttonStyles).toContain('[data-icon="true"]')
  expect(buttonStyles).toContain('[data-press="none"]')
  expect(buttonStyles).toContain("[data-pending]")
  expect(buttonStyles).toContain("[data-disabled]")
  expect(buttonStyles).toContain(":has(> svg:only-child)")
  expect(buttonStyles).toContain("prefers-reduced-motion")
})

test("an agent can find and press a button with custom content", async () => {
  const onClick = vi.fn()

  render(
    <Button
      data-size="lg"
      data-variant="default"
      onClick={onClick}
    >
      <LogInIcon data-show="idle" aria-hidden="true" />
      <LoaderCircleIcon
        data-show="pending"
        data-slot="spinner"
        aria-hidden="true"
      />
      <span>登录</span>
    </Button>
  )

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })

  const entry = agent
    .snapshot()
    .find((item) => !item.offPage && item.label === "登录")

  expect(entry?.component).toBe("button")
  expect(screen.getByRole("button", { name: "登录" }).getAttribute("data-size"))
    .toBe("lg")

  const result = await agent.act({
    steps: [{ ref: "登录", action: "press" }],
  })

  expect(result.ok, result.error?.message).toBe(true)
  expect(onClick).toHaveBeenCalledOnce()
})

test("custom pending content follows the button state", async () => {
  const user = userEvent.setup()
  let finish: () => void = () => {}
  const request = new Promise<void>((resolve) => {
    finish = resolve
  })

  render(
    <Button
      data-size="sm"
      data-variant="default"
      onClick={() => request}
      pendingAnnouncement="正在登录"
    >
      <LogInIcon data-show="idle" aria-hidden="true" />
      <LoaderCircleIcon
        data-show="pending"
        data-slot="spinner"
        aria-hidden="true"
      />
      <span>登录</span>
    </Button>
  )

  const button = screen.getByRole("button", { name: "登录" })

  expect(button.getAttribute("data-variant")).toBe("default")
  expect(button.querySelector('[data-slot="spinner"]')).not.toBeNull()

  await user.click(button)

  await waitFor(() => {
    expect(button.hasAttribute("data-pending")).toBe(true)
  })
  expect(button.getAttribute("aria-busy")).toBe("true")

  await act(async () => {
    finish()
    await request
  })

  await waitFor(() => {
    expect(button.hasAttribute("data-pending")).toBe(false)
  })
})
