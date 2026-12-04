import type { Metadata } from "next"

import { AccountNav } from "@/components/account/account-nav"
import { requireUser } from "@/lib/auth/session"
import { routes } from "@/lib/routes"

export const metadata: Metadata = {
  title: "Your account · Hungarian Visuals",
  robots: { index: false },
}

export default async function AccountLayout({
  children,
}: LayoutProps<"/account">) {
  await requireUser(routes.account)
  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 gap-8 px-4 pt-8 sm:px-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14 lg:pt-12">
      <AccountNav />
      <div className="min-w-0">{children}</div>
    </main>
  )
}
