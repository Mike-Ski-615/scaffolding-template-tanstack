import type { ErrorComponentProps } from "@tanstack/react-router"

import { Button } from "@ui-sdk/react/button"

export default function AppError({ error, reset }: ErrorComponentProps) {
  return (
    <div
      className="grid flex-1 place-items-center p-6"
      data-panel="main"
      data-slot="chat-page"
    >
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">页面加载失败</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {error instanceof Error ? error.message : "发生了未知错误"}
        </p>
        <Button className="mt-4" type="button" onClick={reset}>
          重试
        </Button>
      </div>
    </div>
  )
}
