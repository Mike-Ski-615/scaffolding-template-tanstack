import { Button } from "@ui-sdk/react/button";
import type { LucideIcon } from "lucide-react";

import styles from "./session-row-action-button.module.css";

type SessionActionButtonProps = {
  icon: LucideIcon;
  intent: "rename" | "archive" | "pin" | "delete";
  label: string;
  onActivate: () => void;
};

export default function SessionActionButton({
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
