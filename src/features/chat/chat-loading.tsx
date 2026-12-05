export default function ChatLoading() {
  return (
    <main
      role="status"
      aria-label="正在加载页面"
      className="grid min-h-full grid-cols-1 place-items-center p-4 md:p-6"
    >
      <div className="w-full max-w-lg">
        <div className="mx-auto mb-4 h-8 w-64 max-w-full animate-pulse rounded-md bg-muted" />
        <div className="h-28 w-full animate-pulse rounded-lg bg-muted" />
      </div>
      <span className="sr-only">正在加载页面</span>
    </main>
  );
}
