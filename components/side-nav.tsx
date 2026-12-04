"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export type SideNavItem = {
  label: string
  href: string
  icon: LucideIcon
  exact?: boolean
}

/** Section navigation for the account: a column on desktop, scrolling pills on mobile. */
function SideNav({
  title,
  items,
  footer,
}: {
  title: string
  items: SideNavItem[]
  footer?: React.ReactNode
}) {
  const pathname = usePathname()
  const active = (item: SideNavItem) =>
    item.exact
      ? pathname === item.href
      : pathname === item.href || pathname.startsWith(`${item.href}/`)

  return (
    <nav aria-label={title} className="lg:sticky lg:top-24 lg:self-start">
      <ul className="-mx-4 flex [scrollbar-width:none] gap-1.5 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-0.5 lg:px-0">
        {items.map((item) => (
          <li key={item.href} className="shrink-0">
            <Link
              href={item.href}
              aria-current={active(item) ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-full px-4 py-2 text-[15px] transition-colors",
                active(item)
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      {footer ? <div className="mt-6 hidden lg:block">{footer}</div> : null}
    </nav>
  )
}

/**
 * The page's h1, for screen readers only: the side nav already shows where you are,
 * so there is no visible title. `children` is an optional short intro line.
 */
function SectionHeading({
  title,
  children,
}: {
  title: string
  children?: React.ReactNode
}) {
  return (
    <>
      <h1 className="sr-only">{title}</h1>
      {children ? (
        <p className="mb-8 max-w-2xl text-sm text-pretty text-muted-foreground">
          {children}
        </p>
      ) : null}
    </>
  )
}

export { SectionHeading, SideNav }
