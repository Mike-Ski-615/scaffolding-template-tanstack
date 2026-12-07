export type ChatJson =
  | boolean
  | null
  | number
  | string
  | ChatJson[]
  | { [key: string]: ChatJson }

export type ChatMessageContent = Array<
  | string
  | {
      data?: ChatJson
      id?: string
      label: string
      status?: "pending" | "unresolved"
      type: string
      value: string
    }
>

export type ChatSession = {
  id: string
  title: string
  description: string
  lastMessage: string
  pinned: boolean
  archived: boolean
  createdAt: string
  updatedAt: string
}

export type ChatMessageRole = "user" | "assistant" | "system"

export type ChatMessage = {
  id: string
  conversationId: string
  role: ChatMessageRole
  content: string
  contentJson: ChatMessageContent
  model: string
  reasoning: string
  createdAt: string
}
