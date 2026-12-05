"use client"

import Link from "next/link"
import { BadgePercent, Plus, Truck } from "lucide-react"

import { FramedArtwork } from "@/components/shop/artwork"
import { Button } from "@/components/ui/button"
import {
  formatPrice,
  framingLabel,
  sizeLabel,
  unitPrice,
  type FramingId,
  type Print,
} from "@/lib/catalog"
import { unlockedBy } from "@/lib/offers"
import { routes } from "@/lib/routes"
import { addToBag, setBagOpen } from "@/lib/store"
import { cn } from "@/lib/utils"

/**
 * Prints to add without leaving the bag: the smallest size, framed like the last print added.
 * A print that would reach the next reward says so.
 */
function SuggestionCard({
  print,
  framing,
  subtotal,
  showUnlock = true,
  className,
}: {
  print: Print
  framing: FramingId
  subtotal: number
  /** Off when every card would carry the same tag: the rail says it once instead. */
  showUnlock?: boolean
  className?: string
}) {
  const size = print.size[0]
  const price = unitPrice(print, size, framing)
  const unlocks = showUnlock ? unlockedBy(subtotal, price) : null

  return (
    <article className={cn("flex flex-col", className)}>
      <Link
        href={routes.product(print.id)}
        onClick={() => setBagOpen(false)}
        className="relative flex aspect-[4/5] items-center justify-center rounded-2xl bg-muted"
      >
        <FramedArtwork print={print} framing={framing} className="w-[62%]" />
        {unlocks ? (
          <UnlockTag offer={unlocks} className="absolute top-2 left-2" />
        ) : null}
      </Link>
      <div className="mt-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={routes.product(print.id)}
            onClick={() => setBagOpen(false)}
            className="block truncate text-sm font-medium hover:underline"
          >
            {print.title}
          </Link>
          <p className="truncate text-xs text-muted-foreground">
            {sizeLabel(size).split(" · ")[0]} · {framingLabel(framing)}
          </p>
        </div>
        <p className="text-sm tabular-nums">{formatPrice(price)}</p>
      </div>
      <Button
        variant="outline"
        className="mt-2 h-10 rounded-full"
        aria-label={`Add ${print.title} to bag`}
        onClick={() => addToBag(print.id, size, framing)}
      >
        <Plus /> Add
      </Button>
    </article>
  )
}

/** "Unlocks free shipping": the one place the signal colour shows up on a print. */
function UnlockTag({
  offer,
  className,
}: {
  offer: { label: string; percentOff?: number }
  className?: string
}) {
  const Icon = offer.percentOff ? BadgePercent : Truck
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-signal py-1 pr-2 pl-1.5 text-[11px] leading-none font-medium whitespace-nowrap text-signal-foreground",
        className
      )}
    >
      <Icon className="size-3" aria-hidden="true" />
      Unlocks {offer.label.toLowerCase()}
    </span>
  )
}

/** "Goes with your bag": a row that scrolls sideways under the bag's prints. */
function SuggestionRail({
  title,
  prints,
  framing,
  subtotal,
}: {
  title: string
  prints: Print[]
  framing: FramingId
  subtotal: number
}) {
  if (!prints.length) return null
  const unlocks = prints.map((p) => unlockedBy(subtotal, unitPrice(p, p.size[0], framing)))
  const shared = unlocks.every((u) => u && u === unlocks[0]) ? unlocks[0] : null
  return (
    <section className="border-t py-5" aria-label={title}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 sm:px-6">
        <h3 className="font-heading text-2xl">{title}</h3>
        {shared ? (
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            Any of these
            <UnlockTag offer={shared} />
          </span>
        ) : null}
      </div>
      <ul className="mt-3 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:scroll-px-6 sm:px-6 [&::-webkit-scrollbar]:hidden">
        {prints.map((p) => (
          <li key={p.id} className="w-[42%] shrink-0 snap-start">
            <SuggestionCard
              print={p}
              framing={framing}
              subtotal={subtotal}
              showUnlock={!shared}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** A grid of suggestions: two columns in the bag sheet, more on the full bag page. */
function SuggestionGrid({
  title,
  prints,
  framing,
  subtotal = 0,
  className,
  listClassName,
}: {
  title: string
  prints: Print[]
  framing: FramingId
  subtotal?: number
  className?: string
  listClassName?: string
}) {
  if (!prints.length) return null
  return (
    <section className={cn("px-4 pb-6 sm:px-6", className)} aria-label={title}>
      <h3 className="font-heading text-2xl">{title}</h3>
      <ul className={cn("mt-3 grid grid-cols-2 gap-x-3 gap-y-6", listClassName)}>
        {prints.map((p) => (
          <li key={p.id}>
            <SuggestionCard print={p} framing={framing} subtotal={subtotal} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export { SuggestionGrid, SuggestionRail }
