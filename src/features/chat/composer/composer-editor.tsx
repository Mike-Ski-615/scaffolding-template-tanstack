import { TokenInputEditor } from "@ui-sdk/react/token-input"
import type { TriggerMenuDataItem } from "@ui-sdk/react/trigger-menu"
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuHint,
  TriggerMenuItem,
  TriggerMenuList,
} from "@ui-sdk/react/trigger-menu"

import { composerFiles, composerSkills } from "./composer-options"

const loadFile = () =>
  new Promise<void>((resolve) => setTimeout(resolve, 800))

type ComposerEditorProps = {
  invalid?: boolean
}

export function ComposerEditor({ invalid }: ComposerEditorProps) {
  return (
    <>
      <TokenInputEditor
        aria-label="消息内容"
        aria-invalid={invalid || undefined}
        placeholder="Write a message…"
        className="min-h-20 w-full rounded-xl border-none"
      />
      <TriggerMenu
        triggers={[
          { char: "@", type: "file", items: composerFiles },
          { char: "/", boundary: "start", type: "skill", items: composerSkills },
        ]}
        onSelect={(_value, details) =>
          details.trigger === "@" ? loadFile() : undefined
        }
      >
        <TriggerMenuHint />
        <TriggerMenuContent>
          <TriggerMenuEmpty>No matches</TriggerMenuEmpty>
          <TriggerMenuList>
            {(state) =>
              (state.items as TriggerMenuDataItem[]).map((item) => (
                <TriggerMenuItem
                  key={item.value}
                  value={item.value}
                  label={item.label}
                  disabled={item.disabled}
                >
                  {item.label}
                </TriggerMenuItem>
              ))
            }
          </TriggerMenuList>
        </TriggerMenuContent>
      </TriggerMenu>
    </>
  )
}
