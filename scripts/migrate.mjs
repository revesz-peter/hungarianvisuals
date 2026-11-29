// Applies every db/migrations/*.sql file in order. Migrations must be idempotent.
// Usage: pnpm db:migrate  (reads .env.local; uses the direct, unpooled connection)
import { readdir, readFile } from "node:fs/promises"
import pg from "pg"

const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL
if (!url) {
  console.error("DATABASE_URL_UNPOOLED / DATABASE_URL is not set (run `neon env pull`).")
  process.exit(1)
}

const client = new pg.Client({ connectionString: url })
await client.connect()
try {
  const dir = new URL("../db/migrations/", import.meta.url)
  const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort()
  for (const file of files) {
    await client.query(await readFile(new URL(file, dir), "utf8"))
    console.log(`applied ${file}`)
  }
} finally {
  await client.end()
}
