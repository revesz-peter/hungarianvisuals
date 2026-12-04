import type { Metadata } from "next"

import { PageIntro } from "@/components/shop/page-intro"
import { SearchView } from "@/components/shop/search-view"

export const metadata: Metadata = { title: "Search · Hungarian Visuals" }

export default async function SearchPage({
  searchParams,
}: PageProps<"/search">) {
  const { q } = await searchParams
  return (
    <main className="mx-auto w-full max-w-360 flex-1 px-4 pt-6 sm:px-6">
      <PageIntro crumbs={[{ label: "Search" }]} title="Search" />
      <SearchView initialQuery={typeof q === "string" ? q : ""} />
    </main>
  )
}
