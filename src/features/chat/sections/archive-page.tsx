import { useSuspenseQuery } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"

import SessionList from "#/features/chat/layout/secondary-sidebar/session-list/session-list"
import { conversationsQueryOptions } from "#/features/chat/sessions/session.queries"
import { useConversationMutations } from "#/features/chat/sessions/use-conversation-mutations"

export default function ArchivePage() {
  const navigate = useNavigate()
  const { isSessionPending, runSessionAction } = useConversationMutations()
  const { data: sessions } = useSuspenseQuery(conversationsQueryOptions)
  const archivedSessions = sessions.filter((session) => session.archived)

  const openSession = (id: string) => {
    void navigate({
      params: { id },
      to: "/sessions/$id",
    })
  }

  return (
    <section
      aria-label="归档会话"
      className="flex min-h-full flex-1 flex-col"
      data-panel="main"
      data-slot="chat-page"
    >
      <div className="px-4 pt-4 pb-2 md:px-6">
        <h1 className="text-xl leading-6 font-semibold">归档</h1>
      </div>

      {archivedSessions.length === 0 ? (
        <div className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
          暂无归档会话
        </div>
      ) : (
        <SessionList
          className="w-full bg-background px-4 pb-4 md:px-6"
          isSessionPending={isSessionPending}
          onOpenSession={openSession}
          onSessionAction={runSessionAction}
          sessions={archivedSessions}
        />
      )}
    </section>
  )
}
