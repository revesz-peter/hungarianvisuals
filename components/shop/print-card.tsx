"use client"

import * as React from "react"
import Link from "next/link"
import { Heart } from "lucide-react"

import { FramedArtwork } from "@/components/shop/artwork"
import {
  formatPrice,
  fromPrice,
  NEW_WITHIN_DAYS,
  type FramingId,
  type Print,
} from "@/lib/catalog"
import { notify } from "@/lib/notify"
import { routes } from "@/lib/routes"
import { toggleSaved, useStore } from "@/lib/store"
import { cn } from "@/lib/utils"

function Tag({
  children,
  solid,
  className,
}: {
  children: React.ReactNode
  solid?: boolean
  className?: string
}) {
  return (
    <span
      className={cn(
        "rounded-full px-2.5 py-1 font-mono text-[10px] leading-none tracking-wider whitespace-nowrap uppercase",
        solid
          ? "bg-foreground text-background"
          : "border bg-background text-foreground",
        className
      )}
    >
      {children}
    </span>
  )
}

/** Most important first. Phones show only the first one: the card is too narrow for more. */
function tagsFor(print: Print) {
  const tags: { label: string; solid?: boolean }[] = []
  if (print.issue01) tags.push({ label: "Issue 01", solid: true })
  if (print.limited) tags.push({ label: `Edition of ${print.limited}` })
  if (print.addedDaysAgo <= NEW_WITHIN_DAYS) tags.push({ label: "New" })
  return tags
}

/** Heart toggle: saves to the shortlist and says so. */
function SaveButton({
  print,
  className,
}: {
  print: Print
  className?: string
}) {
  const saved = useStore((s) => s.saved.includes(print.id))
  return (
    <button
      type="button"
      onClick={() => {
        const now = toggleSaved(print.id)
        notify.success(
          now ? "Saved." : "Removed from saved.",
          now ? `${print.title} is in your saved prints.` : undefined
        )
      }}
      aria-pressed={saved}
      aria-label={
        saved ? `Remove ${print.title} from saved` : `Save ${print.title}`
      }
      className={cn(
        "flex size-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition hover:bg-background",
        className
      )}
    >
      <Heart className={cn("size-4", saved && "fill-current")} />
    </button>
  )
}

/** One print in the grid: the framed work on a grey card (as on the landing page), then title, artist, price. */
function PrintCard({ print, framing }: { print: Print; framing: FramingId }) {
  const saved = useStore((s) => s.saved.includes(print.id))
  const href = routes.product(print.id)

  return (
    <article className="group relative">
      <Link
        href={href}
        aria-label={`${print.title} by ${print.artist}`}
        className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-3xl bg-muted p-[14%] transition-colors group-hover:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_4%)]"
      >
        <div className="absolute top-3 right-14 left-3 flex flex-wrap gap-1.5">
          {tagsFor(print).map((tag, i) => (
            <Tag
              key={tag.label}
              solid={tag.solid}
              className={i > 0 ? "hidden sm:inline-block" : undefined}
            >
              {tag.label}
            </Tag>
          ))}
        </div>
        <FramedArtwork
          print={print}
          framing={framing}
          className="w-full transition-transform duration-500 ease-out group-hover:-translate-y-1"
        />
      </Link>
      <SaveButton
        print={print}
        className={cn(
          "absolute top-2.5 right-2.5",
          !saved &&
            "sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
        )}
      />
      <Link href={href} className="block px-1 pt-3 text-center">
        <h3 className="text-[15px] font-medium group-hover:underline group-hover:underline-offset-4">
          {print.title}
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">
          by {print.artist}
        </p>
        <p className="mt-1 text-sm">
          <span className="text-muted-foreground">from </span>
          {formatPrice(fromPrice(print, framing))}
        </p>
      </Link>
    </article>
  )
}

export { PrintCard, SaveButton, Tag, tagsFor }
