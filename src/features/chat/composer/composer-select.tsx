import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import { cn } from "cn"
import type { ReactNode } from "react"

import type { ComposerOption } from "./composer-options"
import styles from "./composer-toolbar.module.css"

type ComposerSelectProps<T extends string> = {
  className?: string
  disabled?: boolean
  label: string
  name: string
  onValueChange: (value: T) => void
  options: readonly ComposerOption<T>[]
  renderValue?: (label: string) => ReactNode
  value: T
}

export function ComposerSelect<T extends string>({
  className,
  disabled,
  label,
  name,
  onValueChange,
  options,
  renderValue,
  value,
}: ComposerSelectProps<T>) {
  return (
    <Select
      disabled={disabled}
      items={[...options]}
      name={name}
      onValueChange={(next) => {
        if (next) {
          onValueChange(next)
        }
      }}
      value={value}
    >
      <SelectLabel className="sr-only">{label}</SelectLabel>
      <SelectTrigger
        aria-label={label}
        className={cn(styles.trigger, className)}
      >
        <SelectValue>
          {(state) => (renderValue ? renderValue(state.label) : state.label)}
        </SelectValue>
        <ChevronDownIcon className="size-4 shrink-0" aria-hidden="true" />
      </SelectTrigger>
      <SelectContent align="end" className={styles.content} side="top">
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <span className="truncate">{option.label}</span>
            <SelectItemIndicator>
              <CheckIcon className="size-4" aria-hidden="true" />
            </SelectItemIndicator>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
