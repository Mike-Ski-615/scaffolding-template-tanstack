import { TokenComposer } from "./composer/token-composer"

export default function ChatPage() {
  return (
    <div
      className="grid flex-1 grid-cols-1 place-items-center p-4 md:p-6"
      data-slot="chat-page"
      data-panel="main"
    >
      <div className="w-full max-w-lg">
        <h1 className="mb-6 text-center text-2xl leading-8 font-semibold text-balance [view-transition-name:chat-heading]">
          我们从哪里开始呢？
        </h1>
        <TokenComposer />
      </div>
    </div>
  )
}
