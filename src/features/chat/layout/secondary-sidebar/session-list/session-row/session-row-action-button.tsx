import { Button } from "@ui-sdk/react/button";
import { cn } from "cn";
import type { LucideIcon } from "lucide-react";

type SessionActionIntent = "rename" | "archive" | "pin" | "delete";

const intentClassName: Record<SessionActionIntent, string> = {
  archive: "bg-slate-600 hover:bg-slate-600/80",
  delete: "bg-red-600 hover:bg-red-600/80",
  pin: "bg-orange-600 hover:bg-orange-600/80",
  rename: "bg-amber-600 hover:bg-amber-600/80",
} as const;

type SessionActionButtonProps = {
  disabled: boolean;
  icon: LucideIcon;
  intent: SessionActionIntent;
  label: string;
  onActivate: () => void;
};

export default function SessionActionButton({
  disabled,
  icon: Icon,
  intent,
  label,
  onActivate,
}: SessionActionButtonProps) {
  return (
    <Button
      aria-label={label}
      className={cn("text-white", intentClassName[intent])}
      data-icon="true"
      data-intent={intent}
      data-shape="full"
      data-size="xl"
      data-variant="ghost"
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onActivate();
      }}
      onPointerDown={(event) => event.stopPropagation()}
      tabIndex={-1}
      type="button"
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}
