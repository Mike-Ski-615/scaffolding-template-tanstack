import {
  useMutation,
  useMutationState,
  useQueryClient,
} from "@tanstack/react-query"
import { useNavigate, useRouterState } from "@tanstack/react-router"
import { useServerFn } from "@tanstack/react-start"
import { toast } from "@ui-sdk/react/toast"

import type { ComposerFormValues } from "#/schemas/composer"

import type { SessionCollectionAction } from "./session-action-types"
import {
  appendMessage,
  createConversation,
  deleteConversation,
  renameConversation,
  setConversationArchived,
  setConversationPinned,
} from "./session.functions"
import {
  conversationKeys,
  conversationQueryOptions,
  conversationsQueryOptions,
} from "./session.queries"
import type { ChatSession } from "./session-types"

type ConversationSnapshot = {
  detail: ChatSession | null | undefined
  list: ChatSession[] | undefined
}

const mutationKeys = {
  append: () => ["conversations", "mutation", "append"] as const,
  archive: () => ["conversations", "mutation", "archive"] as const,
  create: () => ["conversations", "mutation", "create"] as const,
  delete: () => ["conversations", "mutation", "delete"] as const,
  pin: () => ["conversations", "mutation", "pin"] as const,
  rename: () => ["conversations", "mutation", "rename"] as const,
}

function sortConversations(sessions: ChatSession[]) {
  return [...sessions].sort((left, right) => {
    if (left.pinned !== right.pinned) {
      return left.pinned ? -1 : 1
    }

    return (
      new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime()
    )
  })
}

function showMutationError(error: unknown) {
  toast.error(error instanceof Error ? error.message : "会话操作失败，请重试")
}

export function useConversationMutations() {
  const navigate = useNavigate()
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const queryClient = useQueryClient()
  const appendMessageFn = useServerFn(appendMessage)
  const createConversationFn = useServerFn(createConversation)
  const deleteConversationFn = useServerFn(deleteConversation)
  const renameConversationFn = useServerFn(renameConversation)
  const setArchivedFn = useServerFn(setConversationArchived)
  const setPinnedFn = useServerFn(setConversationPinned)

  const createMutation = useMutation({
    mutationFn: (data: ComposerFormValues) => createConversationFn({ data }),
    mutationKey: mutationKeys.create(),
    onError: showMutationError,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: conversationKeys.list(),
      }),
  })

  const appendMutation = useMutation({
    mutationFn: (data: ComposerFormValues & { conversationId: string }) =>
      appendMessageFn({ data }),
    mutationKey: mutationKeys.append(),
    onError: showMutationError,
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: conversationKeys.detail(variables.conversationId),
        }),
        queryClient.invalidateQueries({
          queryKey: conversationKeys.list(),
        }),
        queryClient.invalidateQueries({
          queryKey: conversationKeys.messages(variables.conversationId),
        }),
      ])
    },
  })

  const renameMutation = useMutation({
    mutationFn: (data: { id: string; name: string }) =>
      renameConversationFn({ data }),
    mutationKey: mutationKeys.rename(),
    onError: (
      error,
      variables,
      context: ConversationSnapshot | undefined
    ) => {
      queryClient.setQueryData(
        conversationsQueryOptions.queryKey,
        context?.list
      )
      queryClient.setQueryData(
        conversationQueryOptions(variables.id).queryKey,
        context?.detail
      )
      showMutationError(error)
    },
    onMutate: async (variables): Promise<ConversationSnapshot> => {
      await Promise.all([
        queryClient.cancelQueries({
          queryKey: conversationsQueryOptions.queryKey,
        }),
        queryClient.cancelQueries({
          queryKey: conversationQueryOptions(variables.id).queryKey,
        }),
      ])

      const list = queryClient.getQueryData(
        conversationsQueryOptions.queryKey
      )
      const detail = queryClient.getQueryData(
        conversationQueryOptions(variables.id).queryKey
      )

      queryClient.setQueryData(
        conversationsQueryOptions.queryKey,
        (current: ChatSession[] | undefined) =>
          current?.map((session) =>
            session.id === variables.id
              ? { ...session, title: variables.name }
              : session
          )
      )
      queryClient.setQueryData(
        conversationQueryOptions(variables.id).queryKey,
        (current: ChatSession | null | undefined) =>
          current ? { ...current, title: variables.name } : current
      )

      return { detail, list }
    },
    onSettled: async (_, __, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: conversationKeys.detail(variables.id),
        }),
        queryClient.invalidateQueries({
          queryKey: conversationKeys.list(),
        }),
      ])
    },
  })

  const pinMutation = useMutation({
    mutationFn: (data: { id: string; pinned: boolean }) =>
      setPinnedFn({ data }),
    mutationKey: mutationKeys.pin(),
    onError: (
      error,
      variables,
      context: ConversationSnapshot | undefined
    ) => {
      queryClient.setQueryData(
        conversationsQueryOptions.queryKey,
        context?.list
      )
      queryClient.setQueryData(
        conversationQueryOptions(variables.id).queryKey,
        context?.detail
      )
      showMutationError(error)
    },
    onMutate: async (variables): Promise<ConversationSnapshot> => {
      await Promise.all([
        queryClient.cancelQueries({
          queryKey: conversationsQueryOptions.queryKey,
        }),
        queryClient.cancelQueries({
          queryKey: conversationQueryOptions(variables.id).queryKey,
        }),
      ])

      const list = queryClient.getQueryData(
        conversationsQueryOptions.queryKey
      )
      const detail = queryClient.getQueryData(
        conversationQueryOptions(variables.id).queryKey
      )

      queryClient.setQueryData(
        conversationsQueryOptions.queryKey,
        (current: ChatSession[] | undefined) =>
          current
            ? sortConversations(
                current.map((session) =>
                  session.id === variables.id
                    ? { ...session, pinned: variables.pinned }
                    : session
                )
              )
            : current
      )
      queryClient.setQueryData(
        conversationQueryOptions(variables.id).queryKey,
        (current: ChatSession | null | undefined) =>
          current ? { ...current, pinned: variables.pinned } : current
      )

      return { detail, list }
    },
    onSettled: async (_, __, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: conversationKeys.detail(variables.id),
        }),
        queryClient.invalidateQueries({
          queryKey: conversationKeys.list(),
        }),
      ])
    },
  })

  const archiveMutation = useMutation({
    mutationFn: (data: { archived: boolean; id: string }) =>
      setArchivedFn({ data }),
    mutationKey: mutationKeys.archive(),
    onError: showMutationError,
    onSuccess: async (_, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: conversationKeys.detail(variables.id),
        }),
        queryClient.invalidateQueries({
          queryKey: conversationKeys.list(),
        }),
      ])
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteConversationFn({ data: { id } }),
    mutationKey: mutationKeys.delete(),
    onError: showMutationError,
    onSuccess: async (_, id) => {
      queryClient.removeQueries({
        queryKey: conversationKeys.detail(id),
      })
      queryClient.removeQueries({
        queryKey: conversationKeys.messages(id),
      })
      await queryClient.invalidateQueries({
        queryKey: conversationKeys.list(),
      })
    },
  })

  const pendingSessionIds = useMutationState({
    filters: { status: "pending" },
    select: (mutation) => {
      const variables = mutation.state.variables

      if (typeof variables === "string") {
        return variables
      }

      if (variables && typeof variables === "object") {
        if ("conversationId" in variables) {
          return variables.conversationId as string
        }

        if ("id" in variables) {
          return variables.id as string
        }
      }

      return undefined
    },
  })

  const isSessionPending = (id: string) => pendingSessionIds.includes(id)

  const runSessionAction = async (
    sessionId: string,
    action: SessionCollectionAction
  ) => {
    try {
      switch (action.type) {
        case "archive":
          await archiveMutation.mutateAsync({
            archived: action.archived,
            id: sessionId,
          })
          break
        case "delete":
          await deleteMutation.mutateAsync(sessionId)
          break
        case "rename":
          await renameMutation.mutateAsync({
            id: sessionId,
            name: action.name,
          })
          break
        case "toggle-pin":
          await pinMutation.mutateAsync({
            id: sessionId,
            pinned: action.pinned,
          })
          break
        default: {
          const exhaustiveAction: never = action
          return exhaustiveAction
        }
      }

      const leavesCurrentSession =
        pathname === `/sessions/${sessionId}` &&
        (action.type === "delete" ||
          (action.type === "archive" && action.archived))

      if (leavesCurrentSession) {
        await navigate({ to: "/" })
      }

      return true
    } catch {
      return false
    }
  }

  return {
    appendMessage: appendMutation.mutateAsync,
    createConversation: createMutation.mutateAsync,
    isAppending: appendMutation.isPending,
    isCreating: createMutation.isPending,
    isSessionPending,
    runSessionAction,
  }
}
