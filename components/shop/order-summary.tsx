"use client"

import { BagLine } from "@/components/shop/bag-sheet"
import { formatPrice } from "@/lib/catalog"
import type { OrderLine } from "@/lib/store"

/** Lines + subtotal, reward, shipping, total. Used by checkout, the confirmation and order pages. */
function OrderSummary({
  lines,
  subtotal,
  discount = 0,
  shipping,
  total,
}: {
  lines: OrderLine[]
  subtotal: number
  /** Basket reward in euros; 0 hides the line. */
  discount?: number
  shipping: number
  total: number
}) {
  return (
    <div>
      <ul className="divide-y">
        {lines.map((line) => (
          <BagLine key={line.key} line={line} compact />
        ))}
      </ul>
      <dl className="mt-2 flex flex-col gap-1.5 border-t pt-4 text-sm">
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
        <div className="mt-2 flex justify-between text-base font-medium">
          <dt>Total</dt>
          <dd className="tabular-nums">{formatPrice(total)}</dd>
        </div>
      </dl>
    </div>
  )
}

export { OrderSummary }
