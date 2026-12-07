import { Button } from "@ui-sdk/react/button"
import { ArrowUpIcon, PlusIcon } from "lucide-react"

import type { ComposerModel, ComposerReasoning } from "#/schemas/composer"

import {
  composerModels,
  composerReasoningOptions,
} from "./composer-options"
import { ComposerSelect } from "./composer-select"

type ComposerToolbarProps = {
  disabled: boolean
  model: ComposerModel
  onModelChange: (model: ComposerModel) => void
  onReasoningChange: (reasoning: ComposerReasoning) => void
  reasoning: ComposerReasoning
  sendDisabled: boolean
}

export function ComposerToolbar({
  disabled,
  model,
  onModelChange,
  onReasoningChange,
  reasoning,
  sendDisabled,
}: ComposerToolbarProps) {
  return (
    <div className="flex min-w-0 items-center gap-1 p-1">
      <Button
        type="button"
        aria-label="Attach"
        className="shrink-0"
        data-icon="true"
        data-size="md"
        data-variant="secondary"
        disabled={disabled}
      >
        <PlusIcon aria-hidden="true" />
      </Button>
      <div className="ml-auto flex min-w-0 items-center gap-1">
        <ComposerSelect
          className="max-w-28 sm:max-w-40"
          disabled={disabled}
          label="模型"
          name="model"
          onValueChange={onModelChange}
          options={composerModels}
          value={model}
        />
        <ComposerSelect
          className="max-w-20 shrink-0 sm:max-w-32"
          disabled={disabled}
          label="推理强度"
          name="reasoning"
          onValueChange={onReasoningChange}
          options={composerReasoningOptions}
          renderValue={(label) => (
            <>
              <span className="hidden sm:inline">推理 </span>
              {label}
            </>
          )}
          value={reasoning}
        />
        <Button
          type="submit"
          aria-label="Send"
          className="shrink-0"
          data-icon="true"
          data-size="md"
          data-variant="default"
          disabled={sendDisabled}
        >
          <ArrowUpIcon aria-hidden="true" />
        </Button>
      </div>
    </div>
  )
}
