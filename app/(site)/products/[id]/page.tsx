import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ProductView } from "@/components/shop/product-view"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { categories, getPrint } from "@/lib/catalog"
import { routes } from "@/lib/routes"

export async function generateMetadata({
  params,
}: PageProps<"/products/[id]">): Promise<Metadata> {
  const print = getPrint((await params).id)
  return {
    title: print
      ? `${print.title} by ${print.artist} · Hungarian Visuals`
      : "Print not found · Hungarian Visuals",
  }
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[id]">) {
  const print = getPrint((await params).id)
  if (!print) notFound()
  const category = categories.find((c) => c.id === print.medium)

  return (
    <main className="mx-auto w-full max-w-360 flex-1 px-4 pt-6 sm:px-6">
      <Breadcrumb>
        <BreadcrumbList className="font-mono text-[11px] tracking-wider uppercase">
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={routes.home} />}>
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            {category ? (
              <BreadcrumbLink
                render={<Link href={routes.collection(category.id)} />}
              >
                {category.label}
              </BreadcrumbLink>
            ) : (
              <BreadcrumbLink render={<Link href={routes.shop} />}>
                All prints
              </BreadcrumbLink>
            )}
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{print.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <ProductView print={print} />
    </main>
  )
}
