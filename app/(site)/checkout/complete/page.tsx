import type { Metadata } from "next"

import { OrderComplete } from "@/components/shop/checkout-view"
import { getCurrentUser } from "@/lib/auth/session"

export const metadata: Metadata = {
  title: "Thank you · Hungarian Visuals",
  robots: { index: false },
}

export default async function CheckoutCompletePage({
  searchParams,
}: PageProps<"/checkout/complete">) {
  const [{ order }, user] = await Promise.all([searchParams, getCurrentUser()])
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-12 sm:px-6">
      <OrderComplete
        orderId={typeof order === "string" ? order : ""}
        signedIn={Boolean(user)}
      />
    </main>
  )
}
