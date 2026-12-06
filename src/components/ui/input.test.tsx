import { readFileSync } from "node:fs"
import { resolve } from "node:path"

import { Input, InputClear, InputGroup } from "@ui-sdk/react/input"
import { createAgent } from "@ui-sdk/react/agent"
import { act, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { XIcon } from "lucide-react"
import { expect, test } from "vitest"

const agent = createAgent()
const inputStyles = readFileSync(
  resolve(process.cwd(), "src/components/ui/input.module.css"),
  "utf8"
)

test("the input style contract covers its variants and states", () => {
  expect(inputStyles).toContain('[data-slot="input"]')
  expect(inputStyles).toContain('[data-slot="input-group"]')
  expect(inputStyles).toContain('[data-slot="input-clear"]')
  expect(inputStyles).toContain('[data-size="xs"]')
  expect(inputStyles).toContain('[data-size="sm"]')
  expect(inputStyles).toContain('[data-size="md"]')
  expect(inputStyles).toContain('[data-size="lg"]')
  expect(inputStyles).toContain('[data-variant="default"]')
  expect(inputStyles).toContain('[data-variant="filled"]')
  expect(inputStyles).toContain('[data-variant="ghost"]')
  expect(inputStyles).toContain('[data-variant="underline"]')
  expect(inputStyles).toContain('[data-shape="pill"]')
  expect(inputStyles).toContain('[data-align="center"]')
  expect(inputStyles).toContain("[data-inline]")
  expect(inputStyles).toContain("background-clip: padding-box")
  expect(inputStyles).toContain("-webkit-appearance: none")
  expect(inputStyles).toContain(
    "border-radius: max(0px, calc(var(--input-radius) - 1px))"
  )
  expect(inputStyles).toContain('[aria-invalid="true"]')
  expect(inputStyles).toContain("[data-disabled]")
  expect(inputStyles).toContain("[data-readonly]")
  expect(inputStyles).toContain("file-selector-button")
  expect(inputStyles).toContain("prefers-reduced-motion")
})

test("an agent can find and change an input", async () => {
  render(
    <Input
      aria-label="测试输入"
      data-align="center"
      data-inline
      data-shape="pill"
      data-size="sm"
      data-variant="filled"
      defaultValue="旧值"
    />
  )

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })

  const entry = agent
    .snapshot()
    .find((item) => !item.offPage && item.label === "测试输入")

  expect(entry?.component).toBe("input")

  const result = await agent.act({
    steps: [
      {
        ref: "测试输入",
        action: "setValue",
        args: ["新值"],
      },
    ],
  })

  expect(result.ok, result.error?.message).toBe(true)
  expect(screen.getByLabelText<HTMLInputElement>("测试输入").value).toBe("新值")
})

test("the group clear button empties the input and restores focus", async () => {
  const user = userEvent.setup()

  render(
    <InputGroup data-size="sm" data-variant="ghost">
      <Input aria-label="搜索测试" defaultValue="关键词" type="search" />
      <InputClear aria-label="清除搜索">
        <XIcon aria-hidden="true" />
      </InputClear>
    </InputGroup>
  )

  const input = screen.getByLabelText<HTMLInputElement>("搜索测试")

  await user.click(screen.getByRole("button", { name: "清除搜索" }))

  await waitFor(() => {
    expect(input.value).toBe("")
  })
  expect(document.activeElement).toBe(input)
})
