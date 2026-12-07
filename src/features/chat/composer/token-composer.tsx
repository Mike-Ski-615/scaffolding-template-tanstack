import { useForm } from "@tanstack/react-form"
import { useNavigate } from "@tanstack/react-router"
import { toast } from "@ui-sdk/react/toast"
import { TokenInput } from "@ui-sdk/react/token-input"

import { sessionFixtures } from "#/features/chat/sessions/session-fixtures"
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
      form.resetField("message")

      if (sessionId) {
        toast.success(JSON.stringify(value, null, 2))
      }

      const nextSessionId = sessionFixtures[0]?.id

      if (nextSessionId) {
        await navigate({
          params: { id: nextSessionId },
          to: "/sessions/$id",
          viewTransition: true,
        })
      }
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
                    readOnly={isSubmitting}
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
                            disabled={isSubmitting}
                            model={modelField.state.value}
                            onModelChange={modelField.handleChange}
                            onReasoningChange={reasoningField.handleChange}
                            reasoning={reasoningField.state.value}
                            sendDisabled={isSubmitting || messageEmpty}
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
