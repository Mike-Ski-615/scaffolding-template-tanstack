import { TokenComposer } from "#/features/chat/composer/token-composer"

export default function ChatPage() {
  return (
    <section
      aria-label="新建会话"
      className="flex h-full min-h-0 flex-1 flex-col bg-sidebar md:bg-background"
      data-slot="chat-page"
      data-panel="main"
    >
      <div className="flex min-h-0 flex-1 items-center justify-center p-4 md:p-6">
        <h1 className="max-w-lg text-center text-2xl leading-8 font-semibold text-balance">
          我们从哪里开始呢？
        </h1>
      </div>
      <div className="flex justify-center p-2">
        <TokenComposer />
      </div>
    </section>
  )
}
