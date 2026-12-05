"use client"

import Link from "next/link"
import { ArrowRight, Check, Heart, Package } from "lucide-react"

import { FramedArtwork } from "@/components/shop/artwork"
import { OrderSummary } from "@/components/shop/order-summary"
import { PrintCard } from "@/components/shop/print-card"
import { SectionHeading } from "@/components/side-nav"
import { ButtonLink } from "@/components/button-link"
import { formatPrice, getPrint, prints } from "@/lib/catalog"
import { routes } from "@/lib/routes"
import { useHydrated, useStore, type Order } from "@/lib/store"
import { cn } from "@/lib/utils"

const eyebrow =
  "font-mono text-[11px] tracking-wider text-muted-foreground uppercase"
const card = "rounded-3xl bg-muted p-6"

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
})

function itemCount(order: Order) {
  const n = order.lines.reduce((sum, l) => sum + l.qty, 0)
  return `${n} ${n === 1 ? "print" : "prints"}`
}

/**
 * Where an order is. Wireframe: the status moves on with time so the timeline can be seen;
 * the real one comes from the print partner's webhooks.
 */
function progress(order: Order) {
  const minutes = (Date.now() - order.createdAt) / 60_000
  return minutes < 2 ? 1 : minutes < 10 ? 2 : 3
}
const steps = ["Order placed", "Printing in Budapest", "Shipped", "Delivered"]

function Pending() {
  return <div className="h-64 animate-pulse rounded-3xl bg-muted" />
}

function Thumbs({ ids }: { ids: string[] }) {
  return (
    <div className="flex items-end gap-2">
      {[...new Set(ids)].slice(0, 4).map((id) => {
        const print = getPrint(id)
        return print ? (
          <FramedArtwork
            key={id}
            print={print}
            framing="black"
            className="w-12"
          />
        ) : null
      })}
    </div>
  )
}

function AccountOverview() {
  const hydrated = useHydrated()
  const orders = useStore((s) => s.orders)
  const saved = useStore((s) => s.saved)
  if (!hydrated) return <Pending />
  const latest = orders[0]

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Link
        href={latest ? routes.order(latest.id) : routes.orders}
        className={cn(card, "group flex flex-col justify-between gap-6")}
      >
        <div className="flex items-center justify-between">
          <p className={eyebrow}>Latest order</p>
          <Package className="size-4" />
        </div>
        {latest ? (
          <div>
            <Thumbs ids={latest.lines.map((l) => l.printId)} />
            <p className="mt-4 font-heading text-3xl leading-none">
              {steps[progress(latest)]}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {latest.id} · {itemCount(latest)} · {formatPrice(latest.total)}
            </p>
          </div>
        ) : (
          <p className="font-heading text-3xl leading-none text-muted-foreground">
            No orders yet.
          </p>
        )}
      </Link>

      <Link
        href={routes.saved}
        className={cn(card, "group flex flex-col justify-between gap-6")}
      >
        <div className="flex items-center justify-between">
          <p className={eyebrow}>Saved prints</p>
          <Heart className="size-4" />
        </div>
        {saved.length ? (
          <div>
            <Thumbs ids={saved} />
            <p className="mt-4 font-heading text-3xl leading-none">
              {saved.length} saved
            </p>
          </div>
        ) : (
          <p className="font-heading text-3xl leading-none text-muted-foreground">
            Tap the heart on any print.
          </p>
        )}
      </Link>

    </div>
  )
}

function OrdersList() {
  const hydrated = useHydrated()
  const orders = useStore((s) => s.orders)
  if (!hydrated) return <Pending />
  if (!orders.length) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-muted px-6 py-16 text-center">
        <p className="font-heading text-3xl">No orders yet.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          When you buy a print, you can follow it from the press to your door
          here.
        </p>
        <ButtonLink className="mt-6 rounded-full" href={routes.shop}>
          Browse prints
        </ButtonLink>
      </div>
    )
  }
  return (
    <ul className="flex flex-col gap-3">
      {orders.map((order) => (
        <li key={order.id}>
          <Link
            href={routes.order(order.id)}
            className="group flex flex-wrap items-center gap-6 rounded-3xl border p-5 hover:bg-muted"
          >
            <Thumbs ids={order.lines.map((l) => l.printId)} />
            <div className="min-w-40 flex-1">
              <p className="font-medium">{order.id}</p>
              <p className="text-sm text-muted-foreground">
                {dateFormat.format(order.createdAt)} · {itemCount(order)}
              </p>
            </div>
            <span className="rounded-full border px-3 py-1 font-mono text-[11px] tracking-wider uppercase">
              {steps[progress(order)]}
            </span>
            <span className="w-16 text-right tabular-nums">
              {formatPrice(order.total)}
            </span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

function OrderDetail({ id }: { id: string }) {
  const hydrated = useHydrated()
  const order = useStore((s) => s.orders.find((o) => o.id === id))
  if (!hydrated) return <Pending />
  if (!order) {
    return (
      <>
        <SectionHeading title="Order not found." />
        <p className="mb-6 text-sm text-muted-foreground">
          We can’t find that order in this browser.
        </p>
        <ButtonLink
          variant="outline"
          className="rounded-full"
          href={routes.orders}
        >
          All orders
        </ButtonLink>
      </>
    )
  }
  const at = progress(order)

  return (
    <>
      <Link
        href={routes.orders}
        className="text-sm text-muted-foreground hover:text-foreground"
      >
        ← All orders
      </Link>
      <h1 className="mt-4 mb-6 text-sm">
        <span className="font-medium">Order {order.id}</span>
        <span className="text-muted-foreground">
          {" "}
          · Placed {dateFormat.format(order.createdAt)}
        </span>
      </h1>

      <ol className="grid gap-3 sm:grid-cols-4">
        {steps.map((step, i) => (
          <li
            key={step}
            className={cn(
              "rounded-2xl border p-4",
              i <= at ? "border-foreground" : "text-muted-foreground"
            )}
          >
            <span
              className={cn(
                "flex size-6 items-center justify-center rounded-full border text-xs",
                i < at && "border-foreground bg-foreground text-background",
                i === at && "border-foreground"
              )}
            >
              {i < at ? <Check className="size-3.5" /> : i + 1}
            </span>
            <p className="mt-3 text-sm">{step}</p>
            {i === at ? (
              <p className="mt-0.5 text-xs text-muted-foreground">Now</p>
            ) : null}
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="rounded-3xl border p-5">
          <OrderSummary
            lines={order.lines}
            subtotal={order.subtotal}
            discount={order.discount}
            shipping={order.shipping}
            total={order.total}
          />
        </div>
        <div className="flex flex-col gap-6 text-sm">
          <div>
            <p className={eyebrow}>Ships to</p>
            <p className="mt-2">
              {order.name}
              <br />
              {order.address.line1}
              <br />
              {order.address.postcode} {order.address.city}
              <br />
              {order.address.country}
            </p>
          </div>
          <div>
            <p className={eyebrow}>Delivery</p>
            <p className="mt-2 capitalize">{order.delivery}</p>
          </div>
          <div>
            <p className={eyebrow}>Receipt</p>
            <p className="mt-2">Sent to {order.email}</p>
          </div>
        </div>
      </div>
    </>
  )
}

function SavedPrints() {
  const hydrated = useHydrated()
  const saved = useStore((s) => s.saved)
  if (!hydrated) return <Pending />
  const list = saved.flatMap((id) => prints.filter((p) => p.id === id))
  if (!list.length) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-muted px-6 py-16 text-center">
        <Heart className="size-6" />
        <p className="mt-4 font-heading text-3xl">Nothing saved yet.</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Tap the heart on any print to keep it here.
        </p>
        <ButtonLink className="mt-6 rounded-full" href={routes.shop}>
          Browse prints
        </ButtonLink>
      </div>
    )
  }
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-3">
      {list.map((p) => (
        <li key={p.id}>
          <PrintCard print={p} framing="black" />
        </li>
      ))}
    </ul>
  )
}

export { AccountOverview, OrderDetail, OrdersList, SavedPrints }
