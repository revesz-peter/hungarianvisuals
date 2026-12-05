import type { Metadata } from "next"

import { BagView } from "@/components/shop/bag-view"
import { PageIntro } from "@/components/shop/page-intro"

export const metadata: Metadata = {
  title: "Your bag · Hungarian Visuals",
  robots: { index: false },
}

export default function BagPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 sm:px-6">
      <PageIntro crumbs={[{ label: "Bag" }]} title="Your bag" showTitle />
      <BagView />
    </main>
  )
}
