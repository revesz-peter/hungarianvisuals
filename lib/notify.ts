"use client"

import { toast } from "sonner"

/**
 * One place for user feedback, so every flow behaves the same way:
 *
 * - Mistakes the person can fix in the form (wrong password, bad code, email taken)
 *   stay inline under the field, where they can't be missed. Callers handle those.
 * - Things they can't fix in the form (no connection, rate limits, server errors)
 *   become an error toast.
 * - Finished actions (account created, email confirmed, signed out) become a success toast.
 */

export type AuthError = { status?: number; statusText?: string; code?: string; message?: string }

const IDS = { error: "hv-error" } // one error toast at a time, replaced rather than stacked

export const notify = {
  success(message: string, description?: string) {
    toast.success(message, { description })
  },
  info(message: string, description?: string) {
    toast(message, { description })
  },
  error(message: string, description?: string) {
    toast.error(message, { id: IDS.error, description })
  },
}

/** For errors that aren't the person's to fix: picks the right message and shows it as a toast. */
export function notifySystemError(error: AuthError | null | undefined, fallback = "Something went wrong.") {
  if (error?.status === 429) {
    notify.error("Too many attempts.", "Wait a minute, then try again.")
  } else if (!error?.status || error.status >= 500) {
    notify.error("We couldn't reach our server.", "Check your connection and try again.")
  } else {
    notify.error(fallback, "Please try again.")
  }
}

/**
 * Runs a Neon Auth client call and gives callers one shape to handle: { data, error }.
 *
 * The Neon client throws on a failed response instead of returning it. The thrown
 * error carries the raw Better Auth body in `.error` (its `code`, such as
 * USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL, and the HTTP `status`), which is what the
 * forms branch on. A throw without a response (offline, DNS, CORS) has status 0.
 */
export async function attempt<T extends { data?: unknown; error: unknown }>(
  call: () => Promise<T>
): Promise<{ data: T["data"] | null; error: AuthError | null }> {
  try {
    const result = await call()
    return { data: result.data ?? null, error: (result.error as AuthError | null) ?? null }
  } catch (thrown) {
    return { data: null, error: toAuthError(thrown) }
  }
}

function toAuthError(thrown: unknown): AuthError {
  if (thrown && typeof thrown === "object") {
    const raw = (thrown as { error?: unknown }).error
    if (raw && typeof raw === "object" && "status" in raw) {
      const body = raw as { status: number; code?: unknown; message?: unknown }
      return {
        status: body.status,
        code: typeof body.code === "string" ? body.code : undefined,
        message: typeof body.message === "string" ? body.message : undefined,
      }
    }
    const status = (thrown as { status?: unknown }).status
    if (typeof status === "number" && status > 0) {
      return { status, message: (thrown as { message?: string }).message }
    }
  }
  return { status: 0, message: "Network error" }
}
