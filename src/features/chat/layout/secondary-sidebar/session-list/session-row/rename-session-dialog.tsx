import type { SubmitEvent } from "react";

import type { ChatSession } from "#/features/chat/sessions/session-types";

import { Button } from "@ui-sdk/react/button";
import {
  Dialog,
  DialogBackdrop,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@ui-sdk/react/dialog";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import { Input } from "@ui-sdk/react/input";

type RenameSessionDialogProps = {
  onOpenChange: (open: boolean) => void;
  onRename: (name: string) => Promise<boolean>;
  open: boolean;
  pending: boolean;
  session: ChatSession;
};

export default function RenameSessionDialog({
  onOpenChange,
  onRename,
  open,
  pending,
  session,
}: RenameSessionDialogProps) {
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextName = String(
      new FormData(event.currentTarget).get("name") ?? "",
    ).trim();

    if (!nextName) {
      return;
    }

    if (await onRename(nextName)) {
      onOpenChange(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop />
      <DialogContent
        className="sm:max-w-sm"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <DialogTitle>重命名会话</DialogTitle>
        <DialogDescription>
          输入新的会话名称，保存后会立即更新列表。
        </DialogDescription>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <Field>
            <FieldLabel>会话名称</FieldLabel>
            <Input
              autoFocus
              defaultValue={session.title}
              name="name"
              required
            />
          </Field>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              data-size="sm"
              data-variant="ghost"
              disabled={pending}
              onClick={() => onOpenChange(false)}
            >
              取消
            </Button>
            <Button
              type="button"
              data-size="sm"
              data-variant="default"
              disabled={pending}
              pendingAnnouncement="正在保存"
              onClick={(event) =>
                event.currentTarget.closest("form")?.requestSubmit()
              }
            >
              保存
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
