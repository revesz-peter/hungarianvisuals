import { attachDatabasePool } from "@vercel/functions"
import { Pool } from "pg"

// One pool per server instance. On Vercel Fluid compute, attachDatabasePool
// closes idle clients before the instance suspends; elsewhere it is harmless.
const globalForDb = globalThis as typeof globalThis & { __hvPool?: Pool }

export function getPool(): Pool {
  if (!globalForDb.__hvPool) {
    const connectionString = process.env.DATABASE_URL
    if (!connectionString) throw new Error("DATABASE_URL is not set")
    const pool = new Pool({ connectionString })
    attachDatabasePool(pool)
    globalForDb.__hvPool = pool
  }
  return globalForDb.__hvPool
}
