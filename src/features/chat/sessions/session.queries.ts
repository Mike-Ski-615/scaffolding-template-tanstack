import { queryOptions } from "@tanstack/react-query"

import {
  getConversation,
  listConversations,
  listMessages,
} from "./session.functions"

export const conversationKeys = {
  all: ["conversations"] as const,
  detail: (id: string) => ["conversations", "detail", id] as const,
  list: () => ["conversations", "list"] as const,
  messages: (id: string) => ["conversations", "messages", id] as const,
}

export const conversationsQueryOptions = queryOptions({
  queryFn: () => listConversations(),
  queryKey: conversationKeys.list(),
})

export const conversationQueryOptions = (id: string) =>
  queryOptions({
    queryFn: () => getConversation({ data: { id } }),
    queryKey: conversationKeys.detail(id),
  })

export const messagesQueryOptions = (id: string) =>
  queryOptions({
    queryFn: () => listMessages({ data: { id } }),
    queryKey: conversationKeys.messages(id),
  })
