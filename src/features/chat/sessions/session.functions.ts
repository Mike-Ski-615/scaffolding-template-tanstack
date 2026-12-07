import { and, asc, desc, eq, sql } from "drizzle-orm"
import { createServerFn } from "@tanstack/react-start"
import { getRequestHeaders } from "@tanstack/react-start/server"
import { toLabel } from "@ui-sdk/react/token-input"
import * as v from "valibot"

import { auth } from "#/lib/auth/auth"
import { db } from "#/lib/db/db"
import {
  conversation,
  message,
  type ConversationRow,
  type MessageRow,
} from "#/lib/db/schema/schema"
import { composerSchema } from "#/schemas/composer"

import type {
  ChatMessage,
  ChatMessageContent,
  ChatSession,
} from "./session-types"

const conversationIdSchema = v.object({
  id: v.pipe(v.string(), v.uuid()),
})

const renameConversationSchema = v.object({
  id: v.pipe(v.string(), v.uuid()),
  name: v.pipe(
    v.string(),
    v.check((value) => value.trim().length > 0, "请输入会话名称"),
    v.maxLength(100, "会话名称最多 100 个字符"),
  ),
})

const archiveConversationSchema = v.object({
  archived: v.boolean(),
  id: v.pipe(v.string(), v.uuid()),
})

const pinConversationSchema = v.object({
  id: v.pipe(v.string(), v.uuid()),
  pinned: v.boolean(),
})

const appendMessageSchema = v.object({
  conversationId: v.pipe(v.string(), v.uuid()),
  message: composerSchema.entries.message,
  model: composerSchema.entries.model,
  reasoning: composerSchema.entries.reasoning,
})

type ConversationQueryRow = Pick<
  ConversationRow,
  "archived" | "createdAt" | "description" | "id" | "pinned" | "title" | "updatedAt"
> & {
  lastMessage: string
}

function toChatSession(row: ConversationQueryRow): ChatSession {
  return {
    archived: row.archived,
    createdAt: row.createdAt.toISOString(),
    description: row.description,
    id: row.id,
    lastMessage: row.lastMessage,
    pinned: row.pinned,
    title: row.title,
    updatedAt: row.updatedAt.toISOString(),
  }
}

function toChatMessage(row: MessageRow): ChatMessage {
  return {
    content: row.content,
    contentJson: row.contentJson as ChatMessageContent,
    conversationId: row.conversationId,
    createdAt: row.createdAt.toISOString(),
    id: row.id,
    model: row.model,
    reasoning: row.reasoning,
    role: row.role,
  }
}

async function requireUserId() {
  const session = await auth.api.getSession({
    headers: getRequestHeaders(),
  })

  if (!session?.user) {
    throw new Error("Unauthorized")
  }

  return session.user.id
}

function conversationSelection() {
  return {
    archived: conversation.archived,
    createdAt: conversation.createdAt,
    description: conversation.description,
    id: conversation.id,
    lastMessage: sql<string>`coalesce((
      select ${message.content}
      from ${message}
      where ${message.conversationId} = "conversation"."id"
      order by ${message.createdAt} desc, ${message.id} desc
      limit 1
    ), '')`.as("last_message"),
    pinned: conversation.pinned,
    title: conversation.title,
    updatedAt: conversation.updatedAt,
  }
}

async function findConversation(userId: string, id: string) {
  const [row] = await db
    .select(conversationSelection())
    .from(conversation)
    .where(and(eq(conversation.id, id), eq(conversation.userId, userId)))
    .limit(1)

  return row ? toChatSession(row) : null
}

export const listConversations = createServerFn({ method: "GET" }).handler(
  async () => {
    const userId = await requireUserId()
    const rows = await db
      .select(conversationSelection())
      .from(conversation)
      .where(eq(conversation.userId, userId))
      .orderBy(desc(conversation.pinned), desc(conversation.updatedAt))

    return rows.map(toChatSession)
  },
)

export const getConversation = createServerFn({ method: "GET" })
  .validator((data: unknown) => v.parse(conversationIdSchema, data))
  .handler(async ({ data }) => {
    const userId = await requireUserId()
    return findConversation(userId, data.id)
  })

export const listMessages = createServerFn({ method: "GET" })
  .validator((data: unknown) => v.parse(conversationIdSchema, data))
  .handler(async ({ data }) => {
    const userId = await requireUserId()
    const rows = await db
      .select({
        content: message.content,
        contentJson: message.contentJson,
        conversationId: message.conversationId,
        createdAt: message.createdAt,
        id: message.id,
        model: message.model,
        reasoning: message.reasoning,
        role: message.role,
      })
      .from(message)
      .innerJoin(conversation, eq(message.conversationId, conversation.id))
      .where(
        and(
          eq(message.conversationId, data.id),
          eq(conversation.userId, userId),
        ),
      )
      .orderBy(asc(message.createdAt), asc(message.id))

    return rows.map(toChatMessage)
  })

export const createConversation = createServerFn({ method: "POST" })
  .validator((data: unknown) => v.parse(composerSchema, data))
  .handler(async ({ data }) => {
    const userId = await requireUserId()
    const content = toLabel(data.message)

    const created = await db.transaction(async (tx) => {
      const [row] = await tx
        .insert(conversation)
        .values({ userId })
        .returning()

      await tx.insert(message).values({
        content,
        contentJson: data.message,
        conversationId: row.id,
        model: data.model,
        reasoning: data.reasoning,
        role: "user",
      })

      return row
    })

    return toChatSession({
      ...created,
      lastMessage: content,
    })
  })

export const appendMessage = createServerFn({ method: "POST" })
  .validator((data: unknown) => v.parse(appendMessageSchema, data))
  .handler(async ({ data }) => {
    const userId = await requireUserId()
    const content = toLabel(data.message)

    const created = await db.transaction(async (tx) => {
      const [ownedConversation] = await tx
        .update(conversation)
        .set({ updatedAt: new Date() })
        .where(
          and(
            eq(conversation.id, data.conversationId),
            eq(conversation.userId, userId),
          ),
        )
        .returning({ id: conversation.id })

      if (!ownedConversation) {
        throw new Error("会话不存在")
      }

      const [row] = await tx
        .insert(message)
        .values({
          content,
          contentJson: data.message,
          conversationId: data.conversationId,
          model: data.model,
          reasoning: data.reasoning,
          role: "user",
        })
        .returning()

      return row
    })

    return toChatMessage(created)
  })

export const renameConversation = createServerFn({ method: "POST" })
  .validator((data: unknown) => v.parse(renameConversationSchema, data))
  .handler(async ({ data }) => {
    const userId = await requireUserId()
    const [row] = await db
      .update(conversation)
      .set({ title: data.name.trim() })
      .where(and(eq(conversation.id, data.id), eq(conversation.userId, userId)))
      .returning({ id: conversation.id })

    if (!row) {
      throw new Error("会话不存在")
    }

    return row
  })

export const setConversationArchived = createServerFn({ method: "POST" })
  .validator((data: unknown) => v.parse(archiveConversationSchema, data))
  .handler(async ({ data }) => {
    const userId = await requireUserId()
    const [row] = await db
      .update(conversation)
      .set({ archived: data.archived })
      .where(and(eq(conversation.id, data.id), eq(conversation.userId, userId)))
      .returning({ id: conversation.id })

    if (!row) {
      throw new Error("会话不存在")
    }

    return row
  })

export const setConversationPinned = createServerFn({ method: "POST" })
  .validator((data: unknown) => v.parse(pinConversationSchema, data))
  .handler(async ({ data }) => {
    const userId = await requireUserId()
    const [row] = await db
      .update(conversation)
      .set({ pinned: data.pinned })
      .where(and(eq(conversation.id, data.id), eq(conversation.userId, userId)))
      .returning({ id: conversation.id })

    if (!row) {
      throw new Error("会话不存在")
    }

    return row
  })

export const deleteConversation = createServerFn({ method: "POST" })
  .validator((data: unknown) => v.parse(conversationIdSchema, data))
  .handler(async ({ data }) => {
    const userId = await requireUserId()
    const [row] = await db
      .delete(conversation)
      .where(and(eq(conversation.id, data.id), eq(conversation.userId, userId)))
      .returning({ id: conversation.id })

    if (!row) {
      throw new Error("会话不存在")
    }

    return row
  })
