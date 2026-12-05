"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Heart,
  LogIn,
  LogOut,
  Menu,
  Package,
  Palette,
  Settings,
  User,
  UserPlus,
} from "lucide-react"

import { ButtonLink } from "@/components/button-link"
import { BagButton } from "@/components/shop/bag-sheet"
import { SearchDialog } from "@/components/shop/search-dialog"
import { useSignOut } from "@/components/sign-out-button"
import { Wordmark } from "@/components/wordmark"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import type { CurrentUser } from "@/lib/auth/session"
import { artists, categories, facets } from "@/lib/catalog"
import { PLAYFUL_COLORS } from "@/lib/colors"
import { loginWith, routes, withNext } from "@/lib/routes"

const filtered = (query: string) => `${routes.shop}?${query}`

type MenuGroup = {
  label: string
  links: { label: string; href: string; swatch?: string }[]
}

const menus: MenuGroup[] = [
  {
    label: "All prints",
    links: categories
      .filter((c) => c.id !== "issue-01")
      .map((c) => ({
        label: c.id === "all" ? "Shop all" : c.label,
        href: routes.collection(c.id),
      })),
  },
  {
    label: "Style",
    links: facets.style.map((s) => ({
      label: s.label,
      href: filtered(`style=${s.id}`),
    })),
  },
  {
    label: "Colour",
    links: facets.colour.map((c) => ({
      label: c.label,
      href: filtered(`colour=${c.id}`),
      swatch: c.swatch,
    })),
  },
  {
    label: "Size",
    links: facets.size.map((s) => ({
      label: s.label,
      href: filtered(`size=${s.id}`),
    })),
  },
  {
    label: "Room",
    links: facets.room.map((r) => ({
      label: r.label,
      href: filtered(`room=${r.id}`),
    })),
  },
  {
    label: "Artists",
    links: [
      { label: "All artists", href: routes.artists },
      ...artists.map((a) => ({ label: a.name, href: routes.artist(a.slug) })),
      { label: "For artists →", href: routes.join },
    ],
  },
]

/** Which top-level item the current page belongs to, for the underline. */
function currentMenu(pathname: string) {
  if (pathname === routes.collection("issue-01")) return "Issue 01"
  if (
    pathname.startsWith("/collections") ||
    pathname.startsWith("/products") ||
    pathname.startsWith(routes.search)
  )
    return "All prints"
  if (pathname.startsWith(routes.artists) || pathname.startsWith(routes.join))
    return "Artists"
  return null
}

const iconButton = "size-10 rounded-full"

// The current section gets a short ink bar sitting on the header's bottom edge.
const underline =
  "relative after:pointer-events-none after:absolute after:inset-x-3 after:-bottom-3.5 after:h-0.5 after:bg-foreground after:opacity-0 data-current:after:opacity-100"

type HeaderUser = Pick<CurrentUser, "name" | "email"> | null

/** One navbar for the whole site, marketing page included: shop menus, search, account, bag. */
function SiteHeader({ user }: { user: HeaderUser }) {
  const section = currentMenu(usePathname())
  const current = (label: string) =>
    section === label ? { "data-current": "" } : {}

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-360 items-center gap-4 px-4 sm:px-6">
        <MobileMenu user={user} />
        <Wordmark className="shrink-0" />

        <NavigationMenu className="mx-auto hidden lg:flex">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuLink
                render={<Link href={routes.collection("issue-01")} />}
                className={`${underline} px-3 font-medium`}
                {...current("Issue 01")}
              >
                <span
                  className="size-1.5 rounded-full"
                  style={{ background: PLAYFUL_COLORS[0] }}
                  aria-hidden="true"
                />
                Issue 01
              </NavigationMenuLink>
            </NavigationMenuItem>
            {menus.map((menu) => (
              <NavigationMenuItem key={menu.label}>
                <NavigationMenuTrigger
                  className={`${underline} bg-transparent px-3 font-normal`}
                  {...current(menu.label)}
                >
                  {menu.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul
                    className={
                      menu.label === "Colour"
                        ? "grid w-72 grid-cols-2 gap-1 p-2"
                        : "grid w-56 gap-0.5 p-2"
                    }
                  >
                    {menu.links.map((link) => (
                      <li key={link.href}>
                        <NavigationMenuLink
                          render={<Link href={link.href} />}
                          className="px-3 py-2"
                        >
                          {link.swatch ? (
                            <span
                              className="size-4 shrink-0 rounded-full ring-1 ring-black/10"
                              style={{ background: link.swatch }}
                            />
                          ) : null}
                          {link.label}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="ml-auto flex items-center gap-0.5 lg:ml-0">
          <SearchDialog className={iconButton} />
          <AccountMenu user={user} />
          <BagButton className={iconButton} />
        </div>
      </div>
    </header>
  )
}

const accountLinks = [
  { label: "Your account", href: routes.account, icon: User },
  { label: "Orders", href: routes.orders, icon: Package },
  { label: "Saved prints", href: routes.saved, icon: Heart },
  { label: "Settings", href: routes.settings, icon: Settings },
]

/** Signed in: name, account pages, artist applications, sign out. Signed out: log in or create an account. */
function AccountMenu({ user }: { user: HeaderUser }) {
  const pathname = usePathname()
  const { signOut, pending } = useSignOut()
  // Come back here after logging in, unless "here" is the log-in page itself.
  const back =
    pathname.startsWith(routes.login) || pathname.startsWith(routes.signup)
      ? undefined
      : pathname

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={iconButton}
            aria-label={user ? "Account menu" : "Log in or sign up"}
          >
            {user ? (
              <span className="flex size-7 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background uppercase">
                {user.name.slice(0, 1)}
              </span>
            ) : (
              <User className="size-5" />
            )}
          </Button>
        }
      />
      <DropdownMenuContent align="end" className="w-60 p-1.5">
        {user ? (
          <>
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-2 py-1.5">
                <span className="block truncate text-sm font-medium text-foreground">
                  {user.name}
                </span>
                <span className="block truncate text-xs font-normal">
                  {user.email}
                </span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {accountLinks.map(({ label, href, icon: Icon }) => (
                <DropdownMenuItem
                  key={href}
                  render={<Link href={href} />}
                  className="px-2 py-1.5"
                >
                  <Icon />
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              render={<Link href={routes.join} />}
              className="px-2 py-1.5"
            >
              <Palette />
              For artists
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={signOut}
              disabled={pending}
              className="px-2 py-1.5"
            >
              <LogOut />
              {pending ? "Signing out…" : "Sign out"}
            </DropdownMenuItem>
          </>
        ) : (
          <>
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-2 py-1.5 text-xs font-normal">
                No account needed to browse or buy. Sign in to keep orders and
                saved prints together.
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              render={<Link href={back ? loginWith(back) : routes.login} />}
              className="px-2 py-1.5"
            >
              <LogIn />
              Log in
            </DropdownMenuItem>
            <DropdownMenuItem
              render={<Link href={withNext(routes.signup, back)} />}
              className="px-2 py-1.5"
            >
              <UserPlus />
              Create an account
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              render={<Link href={routes.join} />}
              className="px-2 py-1.5"
            >
              <Palette />
              For artists
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Filter groups in the phone menu: folded, so the whole menu fits on one screen. */
const mobileGroups: MenuGroup[] = [
  {
    label: "Medium",
    links: categories
      .filter((c) => !["all", "new", "issue-01"].includes(c.id))
      .map((c) => ({ label: c.label, href: routes.collection(c.id) })),
  },
  ...menus.filter((m) => ["Style", "Colour", "Size", "Room"].includes(m.label)),
]

/**
 * Phones and tablets: a few big links, folded filter groups, and account and artist links
 * pinned to the bottom so they never scroll out of reach.
 */
function MobileMenu({ user }: { user: HeaderUser }) {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const shut = () => setOpen(false)

  const primary = [
    { label: "Issue 01", href: routes.collection("issue-01") },
    { label: "Shop all", href: routes.shop },
    { label: "New in", href: routes.collection("new") },
    { label: "Artists", href: routes.artists },
  ]
  const isCurrent = (href: string) =>
    href === routes.artists ? pathname.startsWith(href) : pathname === href

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={`${iconButton} -ml-2 lg:hidden`}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Button>
        }
      />
      <SheetContent side="left" className="w-[85%] gap-0 sm:max-w-sm">
        <SheetHeader className="border-b">
          <SheetTitle>
            <Wordmark />
          </SheetTitle>
        </SheetHeader>

        <nav aria-label="Menu" className="flex-1 overflow-y-auto overscroll-contain">
          <ul className="flex flex-col px-4 py-3">
            {primary.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={shut}
                  aria-current={isCurrent(href) ? "page" : undefined}
                  className="flex min-h-12 items-center gap-3 font-heading text-3xl decoration-1 underline-offset-[6px] aria-[current=page]:underline"
                >
                  {label === "Issue 01" ? (
                    <>
                      <span
                        className="size-2 shrink-0 rounded-full"
                        style={{ background: PLAYFUL_COLORS[0] }}
                        aria-hidden="true"
                      />
                      {label}
                      <span className="ml-auto font-sans text-xs text-muted-foreground">
                        Opens Feb 2027
                      </span>
                    </>
                  ) : (
                    label
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <Accordion className="border-t px-4">
            {mobileGroups.map((group) => (
              <AccordionItem key={group.label} value={group.label}>
                <AccordionTrigger className="min-h-12 items-center py-0 text-base font-normal hover:no-underline">
                  {group.label}
                </AccordionTrigger>
                <AccordionContent className="pb-4 [&_a]:no-underline">
                  <ul className="flex flex-wrap gap-2">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={shut}
                          className="flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm hover:bg-muted"
                        >
                          {link.swatch ? (
                            <span
                              className="size-3 rounded-full"
                              style={{ background: link.swatch }}
                              aria-hidden="true"
                            />
                          ) : null}
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </nav>

        <SheetFooter className="mt-0 gap-3 border-t">
          <div className="grid grid-cols-2 gap-2">
            {user ? (
              <>
                <ButtonLink href={routes.account} onClick={shut} variant="outline" className="h-11 rounded-full">
                  Your account
                </ButtonLink>
                <ButtonLink href={routes.orders} onClick={shut} variant="outline" className="h-11 rounded-full">
                  Orders
                </ButtonLink>
              </>
            ) : (
              <>
                <ButtonLink href={loginWith(pathname)} onClick={shut} variant="outline" className="h-11 rounded-full">
                  Log in
                </ButtonLink>
                <ButtonLink href={routes.signup} onClick={shut} className="h-11 rounded-full">
                  Create account
                </ButtonLink>
              </>
            )}
          </div>
          <Link
            href={routes.join}
            onClick={shut}
            className="flex min-h-11 items-center justify-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            Are you an artist?
            <span className="text-foreground underline underline-offset-4">Apply here</span>
          </Link>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

export { SiteHeader }
