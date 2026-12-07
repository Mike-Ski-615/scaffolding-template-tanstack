import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@ui-sdk/react/alert-dialog";
import { Button } from "@ui-sdk/react/button";

type DeleteSessionDialogProps = {
  name: string;
  onConfirm: () => Promise<boolean>;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  pending: boolean;
};

export default function DeleteSessionDialog({
  name,
  onConfirm,
  onOpenChange,
  open,
  pending,
}: DeleteSessionDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogBackdrop />
      <AlertDialogContent onPointerDown={(event) => event.stopPropagation()}>
        <div className="flex flex-col gap-2">
          <AlertDialogTitle>删除会话？</AlertDialogTitle>
          <AlertDialogDescription>
            “{name}”将被永久删除，此操作无法撤销。
          </AlertDialogDescription>
        </div>
        <div className="flex flex-col gap-2">
          <AlertDialogClose
            className="w-full"
            data-size="sm"
            data-variant="ghost"
            disabled={pending}
          >
            取消
          </AlertDialogClose>
          <Button
            type="button"
            className="w-full"
            data-agent-confirm={`删除${name}的会话`}
            data-size="sm"
            data-variant="destructive"
            disabled={pending}
            pendingAnnouncement="正在删除"
            onClick={async () => {
              if (await onConfirm()) {
                onOpenChange(false)
              }
            }}
          >
            删除会话
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
