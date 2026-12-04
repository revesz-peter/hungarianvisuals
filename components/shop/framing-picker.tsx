"use client"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { framings, type FramingId } from "@/lib/catalog"
import { cn } from "@/lib/utils"

const frameSwatch: Record<FramingId, string> = {
  none: "bg-[linear-gradient(135deg,transparent_46%,var(--border)_46%,var(--border)_54%,transparent_54%)] bg-background",
  black: "bg-neutral-900",
  white: "bg-[#f6f5f1]",
  oak: "bg-[linear-gradient(135deg,#c8a17a,#a87d55_45%,#c59a6f_70%,#9c7049)]",
}

/** Round swatches for unframed, black, white and oak. */
function FramingPicker({
  value,
  onChange,
}: {
  value: FramingId
  onChange: (framing: FramingId) => void
}) {
  return (
    <ToggleGroup
      value={[value]}
      onValueChange={(v) => v[0] && onChange(v[0] as FramingId)}
      spacing={1}
      aria-label="Framing"
    >
      {framings.map((option) => (
        <ToggleGroupItem
          key={option.id}
          value={option.id}
          aria-label={option.label}
          title={option.label}
          className="size-9 min-w-9 rounded-full p-0 data-pressed:bg-transparent"
        >
          <span
            className={cn(
              "size-7 rounded-full ring-1 ring-black/15 ring-offset-2 ring-offset-background transition",
              frameSwatch[option.id],
              value === option.id && "ring-2 ring-foreground"
            )}
          />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export { FramingPicker }
