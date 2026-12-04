import type { Metadata } from "next"

import { CheckoutView } from "@/components/shop/checkout-view"
import { PageIntro } from "@/components/shop/page-intro"
import { getCurrentUser } from "@/lib/auth/session"

export const metadata: Metadata = {
  title: "Checkout · Hungarian Visuals",
  robots: { index: false },
}

export default async function CheckoutPage() {
  const user = await getCurrentUser()
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 sm:px-6">
      <PageIntro crumbs={[{ label: "Checkout" }]} title="Checkout" />
      <CheckoutView user={user && { name: user.name, email: user.email }} />
    </main>
  )
}
