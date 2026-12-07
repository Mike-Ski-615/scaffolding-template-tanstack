import { Link } from "@tanstack/react-router"

import { Button } from "@ui-sdk/react/button"

export default function AppNotFound() {
  return (
    <div
      className="grid flex-1 place-items-center p-6"
      data-panel="main"
      data-slot="chat-page"
    >
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">页面不存在</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          这个地址没有对应的内容。
        </p>
        <Button
          className="mt-4"
          data-variant="outline"
          render={<Link to="/" />}
        >
          返回首页
        </Button>
      </div>
    </div>
  )
}
