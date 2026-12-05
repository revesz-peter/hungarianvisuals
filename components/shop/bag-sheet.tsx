"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Maximize2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"

import { FramedArtwork } from "@/components/shop/artwork"
import { SuggestionGrid, SuggestionRail } from "@/components/shop/bag-suggestions"
import { OfferMeter } from "@/components/shop/offer-meter"
import { ButtonLink } from "@/components/button-link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  bagSuggestions,
  formatPrice,
  framingLabel,
  getPrint,
  sizeLabel,
} from "@/lib/catalog"
import { routes } from "@/lib/routes"
import {
  priceLines,
  removeFromBag,
  setBagOpen,
  setQty,
  totals,
  useBagOpen,
  useStore,
  type OrderLine,
} from "@/lib/store"

/** Header bag icon with a count; opens the bag sheet. */
function BagButton({ className }: { className?: string }) {
  const count = useStore((s) => s.bag.reduce((n, i) => n + i.qty, 0))
  const onBagPage = usePathname() === routes.bag
  return (
    <Button
      variant="ghost"
      size="icon"
      className={`relative ${className ?? ""}`}
      aria-label={
        count ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag, empty"
      }
      // On the full bag page the bag is already open: go to its top instead.
      onClick={() =>
        onBagPage ? window.scrollTo({ top: 0, behavior: "smooth" }) : setBagOpen(true)
      }
    >
      <ShoppingBag className="size-5" />
      {count ? <CountDot value={count} /> : null}
    </Button>
  )
}

function CountDot({ value }: { value: number }) {
  return (
    <span className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 font-mono text-[10px] leading-none text-background tabular-nums">
      {value}
    </span>
  )
}

function BagLine({ line, compact }: { line: OrderLine; compact?: boolean }) {
  const print = getPrint(line.printId)
  if (!print) return null
  return (
    <li className="flex gap-4 py-4">
      <Link
        href={routes.product(print.id)}
        onClick={() => setBagOpen(false)}
        className="flex w-20 shrink-0 items-center justify-center rounded-xl bg-muted p-2.5"
      >
        <FramedArtwork
          print={print}
          framing={line.framing}
          className="w-full"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={routes.product(print.id)}
              onClick={() => setBagOpen(false)}
              className="font-medium hover:underline"
            >
              {print.title}
            </Link>
            <p className="text-sm text-muted-foreground">by {print.artist}</p>
          </div>
          <p className="text-sm tabular-nums">
            {formatPrice(line.unitPrice * line.qty)}
          </p>
        </div>
        <p className="mt-1 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {sizeLabel(line.size)} · {framingLabel(line.framing)}
        </p>
        {compact ? (
          <p className="mt-auto pt-2 text-sm text-muted-foreground">
            Qty {line.qty}
          </p>
        ) : (
          <div className="mt-auto flex items-center justify-between pt-3">
            <div className="flex items-center rounded-full border">
              <Button
                variant="ghost"
                size="icon"
                className="size-8 rounded-full"
                aria-label="One less"
                onClick={() => setQty(line.key, line.qty - 1)}
              >
                <Minus className="size-3.5" />
              </Button>
              <span
                className="w-6 text-center text-sm tabular-nums"
                aria-label="Quantity"
              >
                {line.qty}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 rounded-full"
                aria-label="One more"
                disabled={line.qty >= 9}
                onClick={() => setQty(line.key, line.qty + 1)}
              >
                <Plus className="size-3.5" />
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
              onClick={() => removeFromBag(line.key)}
            >
              <Trash2 className="size-3.5" />
              Remove
            </Button>
          </div>
        )}
      </div>
    </li>
  )
}

/** The bag, as a sheet from the right. Mounted once in the site layout. */
function BagSheet() {
  const open = useBagOpen()
  const lines = useStore((s) => s.bag)
  const priced = priceLines(lines)
  const { subtotal, discount, shipping, total, count } = totals(priced)
  const shut = () => setBagOpen(false)
  // Suggestions come framed like the last print added, so a wall stays consistent.
  const framing = lines.at(-1)?.framing ?? "black"
  const suggestions = bagSuggestions(
    lines.map((l) => l.printId),
    priced.length ? 6 : 4
  )

  return (
    <Sheet open={open} onOpenChange={setBagOpen}>
      <SheetContent side="right" className="gap-0 data-[side=right]:w-full sm:max-w-md">
        <SheetHeader className="relative border-b sm:px-6">
          <ButtonLink
            href={routes.bag}
            onClick={shut}
            variant="ghost"
            size="icon-sm"
            className="absolute top-3 right-12"
            aria-label="Open the full bag"
            title="Open the full bag"
          >
            <Maximize2 />
          </ButtonLink>
          <SheetTitle className="font-heading text-3xl font-normal">
            Your bag
          </SheetTitle>
          <SheetDescription>
            {count
              ? `${count} ${count === 1 ? "print" : "prints"}, printed to order.`
              : "Nothing in here yet."}
          </SheetDescription>
        </SheetHeader>

        <OfferMeter subtotal={subtotal} />

        <div className="flex-1 overflow-y-auto overscroll-contain">
          {priced.length ? (
            <>
              <ul className="divide-y px-4 sm:px-6">
                {priced.map((line) => (
                  <BagLine key={line.key} line={line} />
                ))}
              </ul>
              <SuggestionRail
                title="Goes with your bag"
                prints={suggestions}
                framing={framing}
                subtotal={subtotal}
              />
            </>
          ) : (
            <>
              <div className="px-4 pt-8 pb-6 text-center sm:px-6">
                <p className="font-heading text-4xl">Empty walls.</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Find something nobody else has on theirs.
                </p>
              </div>
              <SuggestionGrid
                title="Start with Issue 01"
                prints={suggestions}
                framing={framing}
              />
            </>
          )}
        </div>

        <SheetFooter className="mt-0 gap-3 border-t sm:px-6">
          {priced.length ? (
            <>
              <dl className="flex flex-col gap-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                {discount ? (
                  <div className="flex justify-between text-signal-ink">
                    <dt>Discount</dt>
                    <dd className="tabular-nums">−{formatPrice(discount)}</dd>
                  </div>
                ) : null}
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Shipping</dt>
                  <dd className="tabular-nums">
                    {shipping ? formatPrice(shipping) : "Free"}
                  </dd>
                </div>
              </dl>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                <ButtonLink
                  variant="outline"
                  className="h-12 rounded-full px-5 text-base"
                  href={routes.bag}
                  onClick={shut}
                >
                  Edit bag
                </ButtonLink>
                <ButtonLink
                  className="h-12 rounded-full text-base"
                  href={routes.checkout}
                  onClick={shut}
                >
                  Checkout · {formatPrice(total)}
                </ButtonLink>
              </div>
            </>
          ) : (
            <ButtonLink
              className="h-12 rounded-full text-base"
              href={routes.shop}
              onClick={shut}
            >
              Browse all prints
            </ButtonLink>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export { BagButton, BagLine, BagSheet, CountDot }
