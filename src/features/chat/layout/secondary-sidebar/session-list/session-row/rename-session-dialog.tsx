
import * as React from "react";

import type { ChatSession } from "@/features/chat/sessions/session-types";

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
  onRename: (name: string) => void;
  open: boolean;
  session: ChatSession;
};

export default function RenameSessionDialog({
  onOpenChange,
  onRename,
  open,
  session,
}: RenameSessionDialogProps) {
  const [name, setName] = React.useState(session.name);

  React.useEffect(() => {
    if (open) {
      setName(session.name);
    }
  }, [open, session.name]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextName = name.trim();

    if (!nextName) {
      return;
    }

    onRename(nextName);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogBackdrop />
      <DialogContent className="sm:max-w-sm">
        <DialogTitle>重命名会话</DialogTitle>
        <DialogDescription>
          输入新的会话名称，保存后会立即更新列表。
        </DialogDescription>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <Field>
            <FieldLabel>会话名称</FieldLabel>
            <Input value={name} autoFocus onValueChange={setName} />
          </Field>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              data-size="sm"
              data-variant="ghost"
              onClick={() => onOpenChange(false)}
            >
              取消
            </Button>
            <Button
              type="submit"
              data-size="sm"
              data-variant="default"
              disabled={!name.trim()}
            >
              保存
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
