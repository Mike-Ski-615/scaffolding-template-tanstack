import { useForm } from "@tanstack/react-form"
import { useNavigate } from "@tanstack/react-router"
import { TokenInput } from "@ui-sdk/react/token-input"

import { useConversationMutations } from "#/features/chat/sessions/use-conversation-mutations"
import {
  composerSchema,
  isComposerMessageEmpty,
  type ComposerFormValues,
} from "#/schemas/composer"

import { ComposerEditor } from "./composer-editor"
import {
  defaultComposerModel,
  defaultComposerReasoning,
} from "./composer-options"
import { ComposerToken } from "./composer-token"
import { ComposerToolbar } from "./composer-toolbar"

type TokenComposerProps = {
  sessionId?: string
}

export function TokenComposer({ sessionId }: TokenComposerProps) {
  const navigate = useNavigate()
  const {
    appendMessage,
    createConversation,
    isAppending,
    isCreating,
  } = useConversationMutations()
  const mutationPending = isAppending || isCreating
  const defaultValues: ComposerFormValues = {
    message: [],
    model: defaultComposerModel,
    reasoning: defaultComposerReasoning,
  }
  const form = useForm({
    defaultValues,
    validators: {
      onSubmit: composerSchema,
    },
    onSubmit: async ({ value }) => {
      const payload = {
        message: value.message,
        model: value.model,
        reasoning: value.reasoning,
      }

      if (sessionId) {
        await appendMessage({
          conversationId: sessionId,
          ...payload,
        })
        form.resetField("message")
        return
      }

      const conversation = await createConversation(payload)
      form.resetField("message")

      await navigate({
        params: { id: conversation.id },
        to: "/sessions/$id",
        viewTransition: true,
      })
    },
  })

  return (
    <form
      noValidate
      className="mx-auto w-full max-w-lg p-1 bg-accent rounded-2xl [view-transition-name:token-composer]"
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
    >
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(isSubmitting) => (
          <form.Field name="message">
            {(messageField) => {
              const messageEmpty = isComposerMessageEmpty(
                messageField.state.value
              )

              return (
                <div className="flex w-full flex-col rounded-2xl">
                  <TokenInput
                    name="message"
                    readOnly={isSubmitting || mutationPending}
                    renderToken={(token) => <ComposerToken token={token} />}
                    value={messageField.state.value}
                    onValueChange={messageField.handleChange}
                  >
                    <ComposerEditor
                      invalid={
                        messageEmpty &&
                        messageField.state.meta.errors.length > 0
                      }
                    />
                  </TokenInput>
                  <form.Field name="model">
                    {(modelField) => (
                      <form.Field name="reasoning">
                        {(reasoningField) => (
                          <ComposerToolbar
                            disabled={isSubmitting || mutationPending}
                            model={modelField.state.value}
                            onModelChange={modelField.handleChange}
                            onReasoningChange={reasoningField.handleChange}
                            reasoning={reasoningField.state.value}
                            sendDisabled={
                              isSubmitting || mutationPending || messageEmpty
                            }
                          />
                        )}
                      </form.Field>
                    )}
                  </form.Field>
                </div>
              )
            }}
          </form.Field>
        )}
      </form.Subscribe>
    </form>
  )
}
