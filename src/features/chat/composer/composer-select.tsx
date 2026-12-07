import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@ui-sdk/react/select"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import type { ReactNode } from "react"

import type { ComposerOption } from "./composer-options"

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
        className={cn(
          "min-w-0 h-8 gap-1 rounded-md border-0 bg-transparent px-2.5 text-xs leading-4.5 text-foreground",
          "hover:bg-muted data-open:bg-muted focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
          className,
        )}
      >
        <SelectValue className="min-w-0 overflow-hidden text-ellipsis whitespace-nowrap">
          {(state) => (renderValue ? renderValue(state.label) : state.label)}
        </SelectValue>
        <ChevronDownIcon className="size-4 shrink-0" aria-hidden="true" />
      </SelectTrigger>
      <SelectContent align="end" className="min-w-48" side="top">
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
