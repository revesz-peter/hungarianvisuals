/**
 * Which pages need a session. proxy.ts and the pages read this; keep it the only list.
 *
 * - protected: signed-in only. Signed-out visitors are sent to /login.
 * - guestOnly: sign-up and log-in pages. Signed-in visitors are sent to the shop.
 * - everything else is public (the landing page, legal pages, artist pages later).
 *
 * API routes are not covered here: each one checks the session itself and answers
 * 401 (see app/api/me/route.ts), because redirecting a fetch to a login page is wrong.
 */
export const routes = {
  home: "/",
  login: "/login",
  signup: "/signup",
  forgotPassword: "/forgot-password",
  /** The store, as on drool-art.com: /collections/<handle> lists prints, /products/<id> is one print. */
  shop: "/collections/all",
  collection: (handle: string) => `/collections/${handle}`,
  product: (id: string) => `/products/${id}`,
  artists: "/artists",
  artist: (slug: string) => `/artists/${slug}`,
  search: "/search",
  /** The full bag: change size, framing and quantity, save for later. The sheet is the quick view. */
  bag: "/bag",
  checkout: "/checkout",
  checkoutComplete: "/checkout/complete",
  account: "/account",
  orders: "/account/orders",
  order: (id: string) => `/account/orders/${id}`,
  saved: "/account/saved",
  settings: "/account/settings",
  /** Artist applications ("Are you an artist? Apply here" in the hero). */
  join: "/join",
} as const

/** Where people land after logging in or signing up, unless they were sent to log in from a page. */
export const afterSignIn = routes.shop

export const protectedRoutes = [routes.account] as const

export const guestOnlyRoutes = [routes.login, routes.signup, routes.forgotPassword] as const

/** A ?next= value is only followed if it is a path on this site (no open redirects). */
export function safeNext(next: string | null | undefined) {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : afterSignIn
}

export function withNext(href: string, next: string | undefined) {
  return next ? `${href}?next=${encodeURIComponent(next)}` : href
}

export function loginWith(next: string) {
  return withNext(routes.login, next)
}

/** True for the path itself and anything under it: "/account" matches "/account/orders". */
export function matches(pathname: string, list: readonly string[]) {
  return list.some((route) => pathname === route || pathname.startsWith(`${route}/`))
}
