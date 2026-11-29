import { createNeonAuth } from "@neondatabase/auth/next/server"

type NeonAuth = ReturnType<typeof createNeonAuth>

let instance: NeonAuth | undefined

// Created lazily so builds and pages that don't touch auth don't need its env vars.
export function getAuth(): NeonAuth {
  if (!instance) {
    const baseUrl = process.env.NEON_AUTH_BASE_URL
    const secret = process.env.NEON_AUTH_COOKIE_SECRET
    if (!baseUrl) throw new Error("NEON_AUTH_BASE_URL is not set (run `neon env pull`)")
    if (!secret) throw new Error("NEON_AUTH_COOKIE_SECRET is not set (openssl rand -base64 32)")
    instance = createNeonAuth({ baseUrl, cookies: { secret } })
  }
  return instance
}
