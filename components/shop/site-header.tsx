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

import { BagButton } from "@/components/shop/bag-sheet"
import { SearchDialog } from "@/components/shop/search-dialog"
import { useSignOut } from "@/components/sign-out-button"
import { Wordmark } from "@/components/wordmark"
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

/** Phones and tablets: the same menus as a stacked list in a sheet. */
function MobileMenu({ user }: { user: HeaderUser }) {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)
  const pill =
    "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm hover:bg-muted"
  // Plain links that close the sheet (SheetClose would turn them into role="button").
  const close = (href: string, children: React.ReactNode, className = pill) => (
    <Link href={href} className={className} onClick={() => setOpen(false)}>
      {children}
    </Link>
  )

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
      <SheetContent
        side="left"
        className="w-[85%] gap-0 overflow-y-auto sm:max-w-sm"
      >
        <SheetHeader className="border-b">
          <SheetTitle>
            <Wordmark />
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-6 p-4">
          <div className="flex flex-col gap-1">
            {close(
              routes.collection("issue-01"),
              "Issue 01",
              "font-heading text-3xl"
            )}
            {close(routes.shop, "Shop all", "font-heading text-3xl")}
            {close(routes.search, "Search", "font-heading text-3xl")}
          </div>
          {menus.map((menu) => (
            <div key={menu.label}>
              <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                {menu.label}
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {menu.links.map((link) => (
                  <li key={link.href}>
                    {close(
                      link.href,
                      <>
                        {link.swatch ? (
                          <span
                            className="size-3 rounded-full"
                            style={{ background: link.swatch }}
                          />
                        ) : null}
                        {link.label}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              Account
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {user ? (
                [
                  ...accountLinks,
                  { label: "For artists", href: routes.join },
                ].map((link) => (
                  <li key={link.href}>{close(link.href, link.label)}</li>
                ))
              ) : (
                <>
                  <li>{close(loginWith(pathname), "Log in")}</li>
                  <li>{close(routes.signup, "Create an account")}</li>
                </>
              )}
            </ul>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
  )
}

export { SiteHeader }
