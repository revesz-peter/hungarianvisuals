import { NextResponse, type NextRequest } from "next/server"

import { getAuth } from "@/lib/auth/server"
import { loginWith, matches, protectedRoutes, routes } from "@/lib/routes"

type Middleware = ReturnType<ReturnType<typeof getAuth>["middleware"]>

let middleware: Middleware | undefined

/**
 * Optimistic routing only. Which pages are protected lives in lib/routes.ts.
 *
 * - Protected pages: Neon Auth validates (and refreshes) the session; signed-out → /login.
 * - Every other page passes through untouched.
 *
 * Guest-only pages (log in, sign up) send signed-in visitors on (to ?next= or the shop) from the page
 * itself, after a real session check. Doing it here from the cookie alone would loop
 * between /login and /account on an expired cookie, which Neon Auth doesn't clear.
 * Pages still check the session themselves (lib/auth/session.ts): this is not the security boundary.
 */
export default async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  if (!matches(pathname, protectedRoutes)) return NextResponse.next()
  middleware ??= getAuth().middleware({ loginUrl: routes.login })
  const response = await middleware(request)

  // Remember where they were going, so logging in brings them back (?next=).
  const location = response.headers.get("location")
  if (location && new URL(location, request.url).pathname === routes.login) {
    const redirect = NextResponse.redirect(new URL(loginWith(pathname + search), request.url), response.status)
    response.headers.getSetCookie().forEach((cookie) => redirect.headers.append("set-cookie", cookie))
    return redirect
  }
  return response
}

// Pages only: skip API routes, Next.js internals and any file with an extension (images, robots.txt…).
export const config = {
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
}
