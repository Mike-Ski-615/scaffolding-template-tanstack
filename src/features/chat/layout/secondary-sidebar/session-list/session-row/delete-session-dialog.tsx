
import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@ui-sdk/react/alert-dialog";

type DeleteSessionDialogProps = {
  name: string;
  onConfirm: () => void;
  onOpenChange: (open: boolean) => void;
  open: boolean;
};

export default function DeleteSessionDialog({
  name,
  onConfirm,
  onOpenChange,
  open,
}: DeleteSessionDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogBackdrop />
      <AlertDialogContent>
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
          >
            取消
          </AlertDialogClose>
          <AlertDialogClose
            className="w-full"
            data-agent-confirm={`删除${name}的会话`}
            data-size="sm"
            value="confirm"
            data-variant="destructive"
            onClick={onConfirm}
          >
            删除会话
          </AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
