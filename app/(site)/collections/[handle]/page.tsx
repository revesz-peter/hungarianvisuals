import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CatalogView } from "@/components/shop/catalog-view"
import { PageIntro } from "@/components/shop/page-intro"
import { categories, filtersFromParams } from "@/lib/catalog"
import { routes } from "@/lib/routes"

function collectionOf(handle: string) {
  return categories.find((c) => c.id === handle)
}

export async function generateMetadata({
  params,
}: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const collection = collectionOf((await params).handle)
  return {
    title: `${collection?.id === "all" ? "All prints" : (collection?.label ?? "Not found")} · Hungarian Visuals`,
    description:
      "Fine-art prints by emerging Hungarian artists, designers and photographers.",
  }
}

export default async function CollectionPage({
  params,
  searchParams,
}: PageProps<"/collections/[handle]">) {
  const collection = collectionOf((await params).handle)
  if (!collection) notFound()
  const filters = {
    ...filtersFromParams(await searchParams),
    category: collection.id,
  }

  return (
    <main className="mx-auto w-full max-w-360 flex-1 px-4 pt-6 sm:px-6">
      <PageIntro
        crumbs={
          collection.id === "all"
            ? [{ label: "All prints" }]
            : [
                { label: "All prints", href: routes.shop },
                { label: collection.label },
              ]
        }
        title={collection.id === "all" ? "All prints" : collection.label}
        showTitle
      />
      {/* Remount when the URL changes (tabs, header menu links), so the view starts from it. */}
      <CatalogView key={JSON.stringify(filters)} initialFilters={filters} />
    </main>
  )
}
