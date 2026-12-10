import { useEffect, useRef } from "react"

import type { ChatMessage } from "#/features/chat/sessions/session-types"

type MessageListProps = {
  messages: ChatMessage[]
}

export default function MessageList({ messages }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" })
  }, [messages])

  return (
    <div className="list min-h-0 flex-1 overflow-y-auto px-4 py-6">
      {messages.length === 0 ? (
        <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
          暂无消息
        </div>
      ) : (
        <>
          <ol
            aria-label="消息历史"
            className="mx-auto flex w-full max-w-3xl flex-col gap-4"
          >
            {messages.map((message) => {
              const isUser = message.role === "user"
              const isSystem = message.role === "system"

              return (
                <li
                  key={message.id}
                  className={
                    isSystem
                      ? "flex justify-center"
                      : isUser
                        ? "flex justify-end"
                        : "flex justify-start"
                  }
                  data-role={message.role}
                >
                  <div
                    className={
                      isSystem
                        ? "max-w-[80%] rounded-lg bg-muted px-3 py-2 text-center text-xs leading-5 text-muted-foreground"
                        : isUser
                          ? "max-w-[80%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm leading-6 whitespace-pre-wrap text-primary-foreground"
                          : "max-w-[80%] rounded-2xl rounded-bl-md bg-muted px-4 py-2.5 text-sm leading-6 whitespace-pre-wrap text-foreground"
                    }
                  >
                    {message.content}
                  </div>
                </li>
              )
            })}
          </ol>
          <div ref={endRef} />
        </>
      )}
    </div>
  )
}
