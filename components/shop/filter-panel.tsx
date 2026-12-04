"use client"

import { Check } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  facets,
  sortOptions,
  type FacetKey,
  type Filters,
  type SortId,
} from "@/lib/catalog"
import { cn } from "@/lib/utils"

const facetTitles: Record<FacetKey, string> = {
  colour: "Colour",
  size: "Size",
  style: "Style",
  room: "Room",
  edition: "Edition",
}

const eyebrow =
  "font-mono text-[11px] tracking-wider text-muted-foreground uppercase"

/** Sort plus one accordion section per facet. Used in the desktop sidebar and the mobile sheet. */
function FilterPanel({
  filters,
  counts,
  onSort,
  onToggle,
  idPrefix,
}: {
  filters: Filters
  /** How many prints in the current category have each value, so empty options can be dimmed. */
  counts: Record<FacetKey, Record<string, number>>
  onSort: (sort: SortId) => void
  onToggle: (key: FacetKey, value: string) => void
  /** Keeps ids unique when the panel renders twice (sidebar and sheet). */
  idPrefix: string
}) {
  return (
    <div>
      <p className={eyebrow}>Sort by</p>
      <RadioGroup
        value={filters.sort}
        onValueChange={(value) => onSort(value as SortId)}
        className="mt-3 gap-2.5"
      >
        {sortOptions.map((option) => (
          <div key={option.id} className="flex items-center gap-2.5">
            <RadioGroupItem
              value={option.id}
              id={`${idPrefix}-sort-${option.id}`}
            />
            <Label
              htmlFor={`${idPrefix}-sort-${option.id}`}
              className="font-normal"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>

      <Accordion
        multiple
        defaultValue={["colour", "style"]}
        className="mt-6 border-t"
      >
        {(Object.keys(facets) as FacetKey[]).map((key) => {
          const selected = filters[key].length
          return (
            <AccordionItem key={key} value={key}>
              <AccordionTrigger className="py-4 text-[15px] font-medium hover:no-underline">
                <span className="flex items-center gap-2">
                  {facetTitles[key]}
                  {selected ? (
                    <span className="rounded-full bg-foreground px-1.5 py-0.5 font-mono text-[10px] leading-none text-background">
                      {selected}
                    </span>
                  ) : null}
                </span>
              </AccordionTrigger>
              <AccordionContent>
                {key === "colour" ? (
                  <ColourSwatches
                    filters={filters}
                    counts={counts.colour}
                    onToggle={onToggle}
                  />
                ) : (
                  <ul className="flex flex-col gap-2.5 pb-2">
                    {facets[key].map((option) => {
                      const id = `${idPrefix}-${key}-${option.id}`
                      const count = counts[key][option.id] ?? 0
                      return (
                        <li
                          key={option.id}
                          className={cn(
                            "flex items-center gap-2.5",
                            !count && "opacity-40"
                          )}
                        >
                          <Checkbox
                            id={id}
                            checked={filters[key].includes(option.id)}
                            onCheckedChange={() => onToggle(key, option.id)}
                          />
                          <Label htmlFor={id} className="flex-1 font-normal">
                            {option.label}
                          </Label>
                          <span className="font-mono text-[11px] text-muted-foreground">
                            {count}
                          </span>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </div>
  )
}

function ColourSwatches({
  filters,
  counts,
  onToggle,
}: {
  filters: Filters
  counts: Record<string, number>
  onToggle: (key: FacetKey, value: string) => void
}) {
  return (
    <div className="grid grid-cols-4 gap-x-2 gap-y-3 pb-2">
      {facets.colour.map((colour) => {
        const active = filters.colour.includes(colour.id)
        return (
          <button
            key={colour.id}
            type="button"
            onClick={() => onToggle("colour", colour.id)}
            aria-pressed={active}
            className={cn(
              "flex flex-col items-center gap-1.5 text-center",
              !counts[colour.id] && "opacity-40"
            )}
          >
            <span
              className={cn(
                "relative flex size-9 items-center justify-center rounded-full ring-1 ring-black/10 ring-offset-2 ring-offset-background transition",
                active && "ring-2 ring-foreground"
              )}
              style={{ background: colour.swatch }}
            >
              {active ? (
                <Check className="size-4 text-white mix-blend-difference" />
              ) : null}
            </span>
            <span className="text-[11px] leading-tight text-muted-foreground">
              {colour.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export { FilterPanel }
