import { Button } from "@ui-sdk/react/button";
import type { LucideIcon } from "lucide-react";

import styles from "./session-row-action-button.module.css";

type SessionActionButtonProps = {
  disabled: boolean;
  icon: LucideIcon;
  intent: "rename" | "archive" | "pin" | "delete";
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
      className={styles.root}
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
