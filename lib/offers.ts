import { FREE_SHIPPING_FROM } from "@/lib/catalog"

/**
 * Basket rewards: the meter in the bag shows them, checkout applies them.
 * PLACEHOLDER: free shipping matches the shipping policy; the 10% tier is a working number
 * to test average order value. Set the real tiers before launch.
 */
export const OFFERS: readonly { from: number; label: string; percentOff?: number }[] = [
  { from: FREE_SHIPPING_FROM, label: "Free shipping" },
  { from: 150, label: "10% off", percentOff: 10 },
]

const top = OFFERS[OFFERS.length - 1].from

/** Whole euros off this subtotal: the best percentage tier reached. */
export function discountFor(subtotal: number) {
  const percent = Math.max(
    0,
    ...OFFERS.filter((o) => subtotal >= o.from).map((o) => o.percentOff ?? 0)
  )
  return Math.round((subtotal * percent) / 100)
}

/** Where a subtotal sits on the meter: the next reward, how far it is, and the bar fill (0–1). */
export function offerProgress(subtotal: number) {
  const next = OFFERS.find((o) => subtotal < o.from) ?? null
  return {
    next,
    toNext: next ? next.from - subtotal : 0,
    fill: Math.min(1, subtotal / top),
    at: (from: number) => from / top,
  }
}

/** The reward that adding `price` would unlock, if any: shown as a tag on suggestions. */
export function unlockedBy(subtotal: number, price: number) {
  const { next } = offerProgress(subtotal)
  return next && subtotal + price >= next.from ? next : null
}
