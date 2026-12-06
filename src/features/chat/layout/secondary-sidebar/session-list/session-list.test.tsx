import { createAgent } from "@ui-sdk/react/agent"
import { act, fireEvent, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test, vi } from "vitest"

import { sessionFixtures } from "@/features/chat/sessions/session-fixtures"

import SessionList from "./session-list"

const agent = createAgent()

test("the session list is named, swipeable, and safe for an agent", async () => {
  const onSessionAction = vi.fn()
  const user = userEvent.setup()

  render(
    <SessionList
      onSessionAction={onSessionAction}
      sessions={sessionFixtures.slice(0, 2)}
    />
  )

  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0))
  })

  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more")

  for (const entry of components) {
    expect(
      entry.label,
      `${entry.component} ${entry.ref} has no name`
    ).toBeTruthy()
  }

  expect(components.map((entry) => entry.label)).toEqual(
    expect.arrayContaining([
      "会话列表",
      "王伟的会话",
      "重命名王伟",
      "删除王伟的会话",
      "李娜的会话",
    ])
  )

  const openRow = await agent.act({
    steps: [
      {
        ref: "会话列表",
        action: "showRow",
        args: ["1", "start"],
      },
    ],
  })
  expect(openRow.ok, openRow.error?.message).toBe(true)
  expect(
    agent.snapshot().find((entry) => entry.component === "session-swipe")
      ?.open
  ).toEqual({ key: "1", side: "start" })

  const closeRow = await agent.act({
    steps: [{ ref: "会话列表", action: "closeRow" }],
  })
  expect(closeRow.ok, closeRow.error?.message).toBe(true)

  const rowButton = screen.getByRole("button", {
    name: "王伟的会话",
  })
  expect(rowButton.getAttribute("data-press")).toBe("none")
  fireEvent.click(rowButton)
  expect(rowButton.getAttribute("aria-expanded")).toBe("false")

  const openStartActions = await agent.act({
    steps: [
      {
        ref: "会话列表",
        action: "showRow",
        args: ["1", "start"],
      },
    ],
  })
  expect(openStartActions.ok, openStartActions.error?.message).toBe(true)

  await user.click(screen.getByRole("button", { name: "归档王伟" }))
  expect(onSessionAction).toHaveBeenCalledWith("1", { type: "archive" })
})
