"use client"

import Link from "next/link"
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"

import { FramedArtwork } from "@/components/shop/artwork"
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
  FREE_SHIPPING_FROM,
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
  return (
    <Button
      variant="ghost"
      size="icon"
      className={`relative ${className ?? ""}`}
      aria-label={
        count ? `Bag, ${count} ${count === 1 ? "item" : "items"}` : "Bag, empty"
      }
      onClick={() => setBagOpen(true)}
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
  const { subtotal, shipping, count } = totals(priced)
  const toFree = FREE_SHIPPING_FROM - subtotal

  return (
    <Sheet open={open} onOpenChange={setBagOpen}>
      <SheetContent side="right" className="w-full gap-0 sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle className="font-heading text-3xl font-normal">
            Your bag
          </SheetTitle>
          <SheetDescription>
            {count
              ? `${count} ${count === 1 ? "print" : "prints"}, printed to order.`
              : "Nothing in here yet."}
          </SheetDescription>
        </SheetHeader>

        {priced.length ? (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-4">
              {priced.map((line) => (
                <BagLine key={line.key} line={line} />
              ))}
            </ul>
            <SheetFooter className="gap-3 border-t">
              <p className="text-center text-xs text-muted-foreground">
                {toFree > 0
                  ? `${formatPrice(toFree)} more for free shipping.`
                  : "Free shipping on this order."}
              </p>
              <dl className="flex flex-col gap-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Shipping</dt>
                  <dd className="tabular-nums">
                    {shipping ? formatPrice(shipping) : "Free"}
                  </dd>
                </div>
              </dl>
              <ButtonLink
                className="h-11 rounded-full"
                href={routes.checkout}
                onClick={() => setBagOpen(false)}
              >
                Checkout · {formatPrice(subtotal + shipping)}
              </ButtonLink>
            </SheetFooter>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="font-heading text-3xl">Empty walls.</p>
            <p className="max-w-xs text-sm text-muted-foreground">
              Find something nobody else has on theirs.
            </p>
            <ButtonLink
              variant="outline"
              className="rounded-full"
              href={routes.shop}
              onClick={() => setBagOpen(false)}
            >
              Browse prints
            </ButtonLink>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}

export { BagButton, BagLine, BagSheet, CountDot }
