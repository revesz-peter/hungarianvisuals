"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CreditCard, Lock, PartyPopper } from "lucide-react"

import { OrderSummary } from "@/components/shop/order-summary"
import { ButtonLink } from "@/components/button-link"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { formatPrice } from "@/lib/catalog"
import { notify } from "@/lib/notify"
import { routes, withNext } from "@/lib/routes"
import {
  placeOrder,
  priceLines,
  totals,
  useHydrated,
  useStore,
  type Order,
} from "@/lib/store"
import { cn } from "@/lib/utils"

const eyebrow =
  "font-mono text-[11px] tracking-wider text-muted-foreground uppercase"
const input = "h-11 rounded-full px-4"
const countries = [
  "Hungary",
  "Austria",
  "Germany",
  "Netherlands",
  "United Kingdom",
  "Czechia",
  "Poland",
  "Other EU country",
]

type Errors = Partial<
  Record<"email" | "name" | "line1" | "city" | "postcode", string>
>

function CheckoutView({
  user,
}: {
  user: { name: string; email: string } | null
}) {
  const router = useRouter()
  const hydrated = useHydrated()
  const bag = useStore((s) => s.bag)
  const [delivery, setDelivery] = React.useState<Order["delivery"]>("standard")
  const [errors, setErrors] = React.useState<Errors>({})
  const [placing, setPlacing] = React.useState(false)

  const lines = priceLines(bag)
  const sums = totals(lines, delivery)

  if (!hydrated) return <div className="h-96" />

  if (!lines.length && !placing) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-muted px-6 py-20 text-center">
        <p className="font-heading text-4xl">Your bag is empty.</p>
        <p className="mt-2 text-muted-foreground">
          Add a print or two, then come back here.
        </p>
        <ButtonLink className="mt-6 rounded-full" href={routes.shop}>
          Browse prints
        </ButtonLink>
      </div>
    )
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (k: string) => String(data.get(k) ?? "").trim()
    const next: Errors = {}
    if (!/^\S+@\S+\.\S+$/.test(get("email")))
      next.email = "Enter an email for the receipt."
    if (!get("name")) next.name = "Who is it for?"
    if (!get("line1")) next.line1 = "Enter the street address."
    if (!get("city")) next.city = "Enter the city."
    if (!get("postcode")) next.postcode = "Enter the postcode."
    setErrors(next)
    if (Object.keys(next).length) return

    setPlacing(true)
    // Wireframe: this is where we'd create a Stripe Checkout Session and redirect to it.
    window.setTimeout(() => {
      const order = placeOrder({
        email: get("email"),
        name: get("name"),
        address: {
          line1: get("line1"),
          city: get("city"),
          postcode: get("postcode"),
          country: get("country"),
        },
        delivery,
      })
      notify.success(
        "Order placed.",
        `${order.id} is on its way to the print lab.`
      )
      router.push(`${routes.checkoutComplete}?order=${order.id}`)
    }, 700)
  }

  const field = (
    name: keyof Errors,
    label: string,
    props: React.ComponentProps<typeof Input> = {}
  ) => (
    <Field data-invalid={Boolean(errors[name]) || undefined}>
      <FieldLabel htmlFor={name} className={eyebrow}>
        {label}
      </FieldLabel>
      <Input
        id={name}
        name={name}
        className={input}
        aria-invalid={Boolean(errors[name]) || undefined}
        onChange={() =>
          errors[name] && setErrors((e) => ({ ...e, [name]: undefined }))
        }
        {...props}
      />
      {errors[name] ? <FieldError>{errors[name]}</FieldError> : null}
    </Field>
  )

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16"
    >
      <div className="flex flex-col gap-10">
        <section className="flex flex-col gap-4">
          <h2 className="font-heading text-3xl">1. Contact</h2>
          {field("email", "Email", {
            type: "email",
            autoComplete: "email",
            defaultValue: user?.email,
          })}
          {user ? null : (
            <p className="text-sm text-muted-foreground">
              Have an account?{" "}
              <Link
                href={withNext(routes.login, routes.checkout)}
                className="text-foreground underline underline-offset-4"
              >
                Log in
              </Link>{" "}
              to keep your orders in one place.
            </p>
          )}
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-heading text-3xl">2. Delivery</h2>
          {field("name", "Full name", {
            autoComplete: "name",
            defaultValue: user?.name,
          })}
          {field("line1", "Street address", { autoComplete: "address-line1" })}
          <div className="grid gap-4 sm:grid-cols-2">
            {field("postcode", "Postcode", { autoComplete: "postal-code" })}
            {field("city", "City", { autoComplete: "address-level2" })}
          </div>
          <Field>
            <FieldLabel htmlFor="country" className={eyebrow}>
              Country
            </FieldLabel>
            <NativeSelect
              id="country"
              name="country"
              defaultValue="Hungary"
              className="w-full [&_select]:h-11 [&_select]:rounded-full [&_select]:px-4"
            >
              {countries.map((c) => (
                <NativeSelectOption key={c} value={c}>
                  {c}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Field>
          <RadioGroup
            value={delivery}
            onValueChange={(v) => setDelivery(v as Order["delivery"])}
            className="mt-2 grid gap-2 sm:grid-cols-2"
          >
            {[
              {
                id: "standard",
                label: "Standard",
                note: "5–8 working days",
                price: totals(lines, "standard").shipping,
              },
              {
                id: "express",
                label: "Express",
                note: "2–3 working days",
                price: totals(lines, "express").shipping,
              },
            ].map((o) => (
              <label
                key={o.id}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 hover:bg-muted",
                  delivery === o.id && "border-foreground"
                )}
              >
                <RadioGroupItem value={o.id} />
                <span className="flex flex-1 flex-col">
                  <span className="text-sm">{o.label}</span>
                  <span className="text-xs text-muted-foreground">
                    {o.note}
                  </span>
                </span>
                <span className="text-sm tabular-nums">
                  {o.price ? formatPrice(o.price) : "Free"}
                </span>
              </label>
            ))}
          </RadioGroup>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="font-heading text-3xl">3. Payment</h2>
          <div className="flex items-start gap-4 rounded-3xl bg-muted p-5">
            <CreditCard className="mt-0.5 size-5 shrink-0" />
            <div className="text-sm">
              <p className="font-medium">
                Card, Apple Pay or Google Pay on Stripe
              </p>
              <p className="mt-1 text-muted-foreground">
                The next step opens Stripe Checkout. In this wireframe the order
                is placed straight away and nothing is charged.
              </p>
            </div>
          </div>
        </section>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl border p-5">
          <p className={eyebrow}>Your order</p>
          <OrderSummary
            lines={lines}
            subtotal={sums.subtotal}
            discount={sums.discount}
            shipping={sums.shipping}
            total={sums.total}
          />
          <Button
            type="submit"
            className="mt-5 h-12 w-full rounded-full text-base"
            disabled={placing}
          >
            <Lock />{" "}
            {placing
              ? "Placing order…"
              : `Place order · ${formatPrice(sums.total)}`}
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Every print is made to order for you.
          </p>
        </div>
      </aside>
    </form>
  )
}

function OrderComplete({
  orderId,
  signedIn,
}: {
  orderId: string
  signedIn: boolean
}) {
  const hydrated = useHydrated()
  const order = useStore((s) => s.orders.find((o) => o.id === orderId))
  if (!hydrated) return <div className="h-96" />
  if (!order) {
    return (
      <div className="text-center">
        <h1 className="font-heading text-4xl">We can’t find that order.</h1>
        <ButtonLink className="mt-6 rounded-full" href={routes.shop}>
          Back to the shop
        </ButtonLink>
      </div>
    )
  }

  return (
    <div>
      <PartyPopper className="size-8" />
      <p className={cn(eyebrow, "mt-6")}>Order {order.id}</p>
      <h1 className="mt-3 font-heading text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.95]">
        Thank you, {order.name.split(" ")[0]}.
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted-foreground">
        Your prints go to the print lab in Budapest today. We’ll email{" "}
        {order.email} when they ship.
      </p>
      <div className="mt-10 rounded-3xl border p-5">
        <OrderSummary
          lines={order.lines}
          subtotal={order.subtotal}
          discount={order.discount}
          shipping={order.shipping}
          total={order.total}
        />
      </div>
      <div className="mt-8 flex flex-wrap gap-2">
        {signedIn ? (
          <ButtonLink className="rounded-full" href={routes.order(order.id)}>
            Track your order
          </ButtonLink>
        ) : (
          <ButtonLink
            className="rounded-full"
            href={withNext(routes.signup, routes.order(order.id))}
          >
            Create an account to track it
          </ButtonLink>
        )}
        <ButtonLink
          variant="outline"
          className="rounded-full"
          href={routes.shop}
        >
          Keep browsing
        </ButtonLink>
      </div>
    </div>
  )
}

export { CheckoutView, OrderComplete }
