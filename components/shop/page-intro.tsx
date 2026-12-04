import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { routes } from "@/lib/routes"

/**
 * The top of every shop page: breadcrumbs, then the h1. With `showTitle` the title is
 * visible; without it the h1 is for screen readers only, for pages whose content is its
 * own title (a print, checkout).
 */
function PageIntro({
  crumbs,
  title,
  showTitle = false,
}: {
  crumbs: { label: string; href?: string }[]
  title: string
  showTitle?: boolean
}) {
  return (
    <>
      <Breadcrumb className="mb-5">
        <BreadcrumbList className="font-mono text-[11px] tracking-wider uppercase">
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href={routes.home} />}>
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          {crumbs.map((crumb) => (
            <span key={crumb.label} className="contents">
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {crumb.href ? (
                  <BreadcrumbLink render={<Link href={crumb.href} />}>
                    {crumb.label}
                  </BreadcrumbLink>
                ) : (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                )}
              </BreadcrumbItem>
            </span>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      {showTitle ? (
        <div className="mb-6 md:mb-8">
          <h1 className="font-heading text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.95] tracking-[-0.015em] text-balance">
            {title}
          </h1>
        </div>
      ) : (
        <h1 className="sr-only">{title}</h1>
      )}
    </>
  )
}

export { PageIntro }
