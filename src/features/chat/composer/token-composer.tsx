
import { Button } from "@ui-sdk/react/button";
import { useNavigate } from "@tanstack/react-router";
import {
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
} from "@ui-sdk/react/token-input";
import type { TriggerMenuDataItem } from "@ui-sdk/react/trigger-menu";
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuHint,
  TriggerMenuItem,
  TriggerMenuList,
} from "@ui-sdk/react/trigger-menu";
import {
  ArrowUpIcon,
  ChevronDownIcon,
  CodeIcon,
  FileIcon,
  LoaderCircleIcon,
  PlusIcon,
  XIcon,
} from "lucide-react";
import type { FormEvent } from "react";

import { sessionFixtures } from "#/features/chat/sessions/session-fixtures";

type TokenComposerProps = {
  sessionId?: string;
};

export function TokenComposer({ sessionId }: TokenComposerProps) {
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (sessionId) {
      return;
    }

    const nextSessionId = sessionFixtures[0]?.id;

    if (nextSessionId) {
      void navigate({
        params: { id: nextSessionId },
        to: "/sessions/$id",
        viewTransition: true,
      });
    }
  };

  const files = [
    { value: "src/app.tsx", label: "app.tsx", keywords: ["src"] },
    { value: "src/routes.ts", label: "routes.ts", keywords: ["src"] },
    { value: "src/styles.css", label: "styles.css", keywords: ["src"] },
    { value: "README.md", label: "README.md" },
    { value: "package.json", label: "package.json" },
  ];

  const skills = [
    {
      value: "search",
      label: "search",
      arguments: [{ name: "query", hint: "<query>", required: true }],
    },
    { value: "review", label: "review" },
    { value: "summarize", label: "summarize" },
  ];

  const loadFile = () =>
    new Promise<void>((resolve) => setTimeout(resolve, 800));

  return (
    <TokenInput
      renderToken={(token) => (
        <TokenInputToken>
          {token.status === "pending" && (
            <LoaderCircleIcon className="animate-spin" aria-hidden="true" />
          )}
          {token.status === "unresolved" && <XIcon aria-hidden="true" />}
          {token.type === "file" && <FileIcon aria-hidden="true" />}
          {token.type === "skill" && <CodeIcon aria-hidden="true" />}
          {token.value}
          <TokenInputTokenRemove>
            <XIcon aria-hidden="true" />
          </TokenInputTokenRemove>
        </TokenInputToken>
      )}
    >
      <TriggerMenu
        triggers={[
          { char: "@", type: "file", items: files },
          { char: "/", boundary: "start", type: "skill", items: skills },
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

      <div className="mx-auto w-full max-w-lg p-2 bg-accent [view-transition-name:token-composer]">
        <form
          className="flex w-full flex-col bg-background"
          onSubmit={handleSubmit}
        >
          <TokenInputEditor
            aria-label="消息内容"
            placeholder="Write a message…"
            className="min-h-20 w-full"
          />
          <div className="flex items-center gap-2 p-2">
            <Button
              type="button"
              aria-label="Attach"
              data-icon="true"
              data-size="sm"
              data-variant="ghost"
            >
              <PlusIcon aria-hidden="true" />
            </Button>
            <div className="ml-auto flex items-center gap-2">
              <Button type="button" data-size="sm" data-variant="ghost">
                <span>ChatGPT 6.1 Sol</span>
                <ChevronDownIcon aria-hidden="true" />
              </Button>
              <Button type="button" data-size="sm" data-variant="ghost">
                <span>效果 强</span>
                <ChevronDownIcon aria-hidden="true" />
              </Button>
              <Button
                type="submit"
                aria-label="Send"
                data-icon="true"
                data-size="sm"
                data-variant="default"
              >
                <ArrowUpIcon aria-hidden="true" />
              </Button>
            </div>
          </div>
        </form>
      </div>
    </TokenInput>
  );
}
