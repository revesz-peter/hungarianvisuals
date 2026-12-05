"use client"

import Link from "next/link"
import {
  Heart,
  Lock,
  Minus,
  Plus,
  RotateCcw,
  Trash2,
  Truck,
} from "lucide-react"

import { ButtonLink } from "@/components/button-link"
import { FramedArtwork } from "@/components/shop/artwork"
import { SuggestionGrid } from "@/components/shop/bag-suggestions"
import { FramingPicker } from "@/components/shop/framing-picker"
import { OfferMeter } from "@/components/shop/offer-meter"
import { Button } from "@/components/ui/button"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import {
  artistOf,
  bagSuggestions,
  formatPrice,
  framingLabel,
  getPrint,
  mediumOf,
  sizeLabel,
  unitPrice,
  type SizeId,
} from "@/lib/catalog"
import { routes } from "@/lib/routes"
import {
  priceLines,
  removeFromBag,
  saveForLater,
  setQty,
  totals,
  updateLine,
  useHydrated,
  useStore,
  type OrderLine,
} from "@/lib/store"

const eyebrow = "text-xs text-muted-foreground"

/** One print in the full bag: everything the product page lets you choose, editable in place. */
function EditableLine({ line }: { line: OrderLine }) {
  const print = getPrint(line.printId)
  if (!print) return null
  const artist = artistOf(print)

  return (
    // Phones: picture and title side by side, the controls full width underneath.
    <li className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-5 py-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6">
      <Link
        href={routes.product(print.id)}
        className="flex aspect-[4/5] items-center justify-center self-start rounded-2xl bg-muted p-3 sm:row-span-2 sm:p-5"
      >
        <FramedArtwork
          print={print}
          framing={line.framing}
          className="w-full"
        />
      </Link>

      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <Link
            href={routes.product(print.id)}
            className="font-heading text-2xl leading-tight hover:underline sm:text-3xl"
          >
            {print.title}
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">
            by{" "}
            <Link
              href={routes.artist(artist.slug)}
              className="underline-offset-4 hover:underline"
            >
              {artist.name}
            </Link>{" "}
            · {mediumOf(print)}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-lg tabular-nums">
            {formatPrice(line.unitPrice * line.qty)}
          </p>
          {line.qty > 1 ? (
            <p className="text-xs text-muted-foreground tabular-nums">
              {formatPrice(line.unitPrice)} each
            </p>
          ) : null}
        </div>
      </div>

      <div className="col-span-2 flex min-w-0 flex-col gap-5 sm:col-span-1 sm:col-start-2">
        <div className="grid gap-4 sm:grid-cols-[minmax(0,14rem)_auto] sm:gap-6">
          <label className="flex flex-col gap-1.5">
            <span className={eyebrow}>Size</span>
            <NativeSelect
              value={line.size}
              onChange={(e) =>
                updateLine(line.key, e.target.value as SizeId, line.framing)
              }
              className="w-full [&_select]:h-10 [&_select]:rounded-full [&_select]:pr-10 [&_select]:pl-4"
            >
              {print.size.map((s) => (
                <NativeSelectOption key={s} value={s}>
                  {sizeLabel(s)} ·{" "}
                  {formatPrice(unitPrice(print, s, line.framing))}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </label>
          <div className="flex flex-col gap-1.5">
            <span className={eyebrow}>
              Framing · {framingLabel(line.framing)}
            </span>
            <FramingPicker
              value={line.framing}
              onChange={(f) => updateLine(line.key, line.size, f)}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center rounded-full border">
            <Button
              variant="ghost"
              size="icon"
              className="size-10 rounded-full"
              aria-label={`One less ${print.title}`}
              onClick={() => setQty(line.key, line.qty - 1)}
            >
              <Minus className="size-3.5" />
            </Button>
            <span
              className="w-7 text-center text-sm tabular-nums"
              aria-label="Quantity"
            >
              {line.qty}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="size-10 rounded-full"
              aria-label={`One more ${print.title}`}
              disabled={line.qty >= 9}
              onClick={() => setQty(line.key, line.qty + 1)}
            >
              <Plus className="size-3.5" />
            </Button>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
              onClick={() => saveForLater(line.key)}
            >
              <Heart className="size-3.5" /> Save for later
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground"
              onClick={() => removeFromBag(line.key)}
            >
              <Trash2 className="size-3.5" /> Remove
            </Button>
          </div>
        </div>

        {print.medium === "painting" ? (
          <p className="text-xs text-muted-foreground">
            A giclée print of the painting, not the original.
          </p>
        ) : null}
      </div>
    </li>
  )
}

/** The full bag (/bag): edit every line, see the rewards and totals, then check out. */
function BagView() {
  const hydrated = useHydrated()
  const bag = useStore((s) => s.bag)
  const priced = priceLines(bag)
  const { subtotal, discount, shipping, total, count } = totals(priced)
  const framing = bag.at(-1)?.framing ?? "black"
  const suggestions = bagSuggestions(
    bag.map((l) => l.printId),
    4
  )

  if (!hydrated) return <div className="h-96" />

  if (!priced.length) {
    return (
      <>
        <div className="flex flex-col items-center rounded-3xl bg-muted px-6 py-16 text-center">
          <p className="font-heading text-5xl">Empty walls.</p>
          <p className="mt-3 text-muted-foreground">
            Find something nobody else has on theirs.
          </p>
          <ButtonLink
            className="mt-6 h-11 rounded-full px-6"
            href={routes.shop}
          >
            Browse all prints
          </ButtonLink>
        </div>
        <SuggestionGrid
          title="Start with Issue 01"
          prints={suggestions}
          framing={framing}
          className="mt-14 px-0 sm:px-0"
          listClassName="gap-x-4 sm:grid-cols-4"
        />
      </>
    )
  }

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
        <div>
          <p className="text-sm text-muted-foreground">
            {count} {count === 1 ? "print" : "prints"}, each printed to order.
          </p>
          <ul className="mt-2 divide-y border-y">
            {priced.map((line) => (
              <EditableLine key={line.key} line={line} />
            ))}
          </ul>
        </div>

        <aside className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start">
          <OfferMeter
            subtotal={subtotal}
            className="rounded-3xl border-0 px-5 sm:px-5"
          />
          <div className="rounded-3xl border p-5">
            <dl className="flex flex-col gap-1.5 text-sm">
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
                <dt className="text-muted-foreground">Standard shipping</dt>
                <dd className="tabular-nums">
                  {shipping ? formatPrice(shipping) : "Free"}
                </dd>
              </div>
              <div className="mt-2 flex justify-between border-t pt-3 text-base font-medium">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatPrice(total)}</dd>
              </div>
            </dl>
            <ButtonLink
              className="mt-5 hidden h-12 w-full rounded-full text-base lg:flex"
              href={routes.checkout}
            >
              Checkout · {formatPrice(total)}
            </ButtonLink>
            <ul className="mt-5 flex flex-col gap-2 text-xs text-muted-foreground">
              <li className="flex gap-2">
                <Truck className="size-3.5 shrink-0" /> Printed to order in
                Budapest. Ships in 5–8 working days, express at checkout.
              </li>
              <li className="flex gap-2">
                <RotateCcw className="size-3.5 shrink-0" /> Arrived damaged? We
                replace it.
              </li>
              <li className="flex gap-2">
                <Lock className="size-3.5 shrink-0" /> Card, Apple Pay or Google
                Pay on Stripe.
              </li>
            </ul>
          </div>
          <Link
            href={routes.shop}
            className="py-2 text-center text-sm underline underline-offset-4 hover:no-underline"
          >
            Continue shopping
          </Link>
        </aside>
      </div>

      <SuggestionGrid
        title="Goes with your bag"
        prints={suggestions}
        framing={framing}
        subtotal={subtotal}
        className="mt-16 px-0 sm:px-0"
        listClassName="gap-x-4 sm:grid-cols-4"
      />

      {/* Phones: checkout stays in reach while editing a long bag. */}
      <div className="sticky bottom-0 z-20 -mx-4 mt-10 border-t bg-background/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
        <ButtonLink
          className="h-12 w-full rounded-full text-base"
          href={routes.checkout}
        >
          Checkout · {formatPrice(total)}
        </ButtonLink>
      </div>
    </>
  )
}

export { BagView }
