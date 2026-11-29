"use server"

import { z } from "zod"

import { getPool } from "@/lib/db"

export type WaitlistState = {
  status: "idle" | "success" | "error"
  message?: string
  email?: string
}

const schema = z.object({
  email: z.email().max(254),
  role: z.enum(["buyer", "artist"]),
})

export async function joinWaitlist(
  _prev: WaitlistState,
  formData: FormData
): Promise<WaitlistState> {
  // Honeypot: real people never fill the hidden "website" field.
  if (formData.get("website")) return { status: "success" }

  const email = String(formData.get("email") ?? "").trim().toLowerCase()
  const parsed = schema.safeParse({ email, role: formData.get("role") ?? "buyer" })
  if (!parsed.success) {
    return { status: "error", message: "Please enter a valid email address.", email }
  }

  if (!process.env.DATABASE_URL) {
    console.error("[waitlist] DATABASE_URL is not set; signup not saved.")
    return { status: "error", message: "Signups aren't open yet. Please try again soon.", email }
  }

  try {
    // Duplicate emails succeed silently; an artist signup upgrades an existing buyer row.
    await getPool().query(
      `insert into waitlist (email, role)
       values ($1, $2)
       on conflict (email) do update set role = 'artist'
       where excluded.role = 'artist'`,
      [parsed.data.email, parsed.data.role]
    )
    return { status: "success" }
  } catch (error) {
    console.error("[waitlist] insert failed", error)
    return { status: "error", message: "Something went wrong. Please try again.", email }
  }
}
