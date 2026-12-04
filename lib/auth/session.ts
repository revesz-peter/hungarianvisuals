import { cache } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"

import { getAuth } from "@/lib/auth/server"
import { loginWith, safeNext } from "@/lib/routes"

export type CurrentUser = {
  id: string
  email: string
  name: string
}

/** The signed-in user, or null. Cached per request, so layouts and pages can all call it. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  await connection() // per-request: never prerender a page that reads the session
  const { data: session } = await getAuth().getSession()
  const user = session?.user
  if (!user?.email) return null
  return { id: user.id, email: user.email, name: user.name || user.email.split("@")[0] }
})

/** Protected pages: the signed-in user, or a redirect to log in that comes back to `here`. */
export async function requireUser(here: string): Promise<CurrentUser> {
  const user = await getCurrentUser()
  if (!user) redirect(loginWith(here))
  return user
}

/** Guest-only pages (log in, sign up, forgot password): signed-in visitors go on to ?next= or the shop. */
export async function redirectIfSignedIn(next?: string | string[]) {
  if (await getCurrentUser()) redirect(safeNext(typeof next === "string" ? next : null))
}
