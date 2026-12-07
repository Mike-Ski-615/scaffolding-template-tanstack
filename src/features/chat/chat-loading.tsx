export default function ChatLoading() {
  return (
    <div
      role="status"
      aria-label="正在加载页面"
      className="grid flex-1 grid-cols-1 place-items-center p-4 md:p-6"
      data-slot="chat-page"
      data-panel="main"
    >
      <div className="w-full max-w-lg">
        <div className="mb-6 flex h-8 items-center justify-center">
          <div className="h-6 w-52 max-w-full animate-pulse rounded-md bg-muted" />
        </div>
        <div className="mx-auto w-full max-w-lg bg-accent p-4">
          <div className="flex w-full flex-col bg-background">
            <div className="min-h-20 w-full p-2">
              <div className="h-16 w-full animate-pulse rounded-md bg-muted" />
            </div>
            <div className="flex items-center gap-2 p-2">
              <div className="size-7 animate-pulse rounded-md bg-muted" />
              <div className="ml-auto flex items-center gap-2">
                <div className="h-7 w-24 animate-pulse rounded-md bg-muted" />
                <div className="h-7 w-14 animate-pulse rounded-md bg-muted" />
                <div className="size-7 animate-pulse rounded-md bg-muted" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">正在加载页面</span>
    </div>
  );
}
