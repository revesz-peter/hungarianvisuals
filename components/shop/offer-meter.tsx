"use client"

import { formatPrice } from "@/lib/catalog"
import { OFFERS, offerProgress } from "@/lib/offers"
import { cn } from "@/lib/utils"

/** The reward meter at the top of the bag: how far to the next reward, with each one marked. */
function OfferMeter({
  subtotal,
  className,
}: {
  subtotal: number
  className?: string
}) {
  const { next, toNext, fill, at } = offerProgress(subtotal)
  const last = OFFERS[OFFERS.length - 1]

  return (
    <div className={cn("border-b bg-muted px-4 pt-3.5 pb-3 sm:px-6", className)}>
      <p className="text-sm" aria-live="polite">
        {subtotal === 0 ? (
          <>{OFFERS.map((o) => o.label).join(" and ")} on bigger orders.</>
        ) : next ? (
          <>
            <span className="font-medium tabular-nums">
              {formatPrice(toNext)}
            </span>{" "}
            more for <span className="font-medium">{next.label.toLowerCase()}</span>.
          </>
        ) : (
          <>
            <span className="font-medium">Free shipping and {last.label}</span>{" "}
            on this order.
          </>
        )}
      </p>

      <div className="relative mt-3 h-1.5 rounded-full bg-foreground/10" aria-hidden="true">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-signal transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${fill * 100}%` }}
        />
        {OFFERS.map((o) => (
          <span
            key={o.label}
            className={cn(
              "absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-muted",
              subtotal >= o.from ? "bg-signal" : "bg-foreground/25"
            )}
            style={{ left: `min(${at(o.from) * 100}%, 100% - 0.375rem)` }}
          />
        ))}
      </div>

      {/* Milestone labels, under their marks; the last one sits flush right. */}
      <div className="relative mt-1.5 h-8 text-[11px] leading-tight" aria-hidden="true">
        {OFFERS.map((o, i) => {
          const done = subtotal >= o.from
          const isLast = i === OFFERS.length - 1
          return (
            <span
              key={o.label}
              className={cn(
                "absolute flex flex-col",
                isLast ? "right-0 items-end" : "-translate-x-1/2 items-center",
                done ? "font-medium text-foreground" : "text-muted-foreground"
              )}
              style={isLast ? undefined : { left: `${at(o.from) * 100}%` }}
            >
              <span className="whitespace-nowrap">{o.label}</span>
              <span className="tabular-nums">{formatPrice(o.from)}</span>
            </span>
          )
        })}
      </div>
    </div>
  )
}

export { OfferMeter }
