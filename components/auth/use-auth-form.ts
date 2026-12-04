"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { authClient } from "@/lib/auth/client"
import { attempt, notify, notifySystemError, type AuthError } from "@/lib/notify"
import { safeNext } from "@/lib/routes"

export type FieldName = "name" | "email" | "password" | "code" | "form"
export type FieldErrors = Partial<Record<FieldName, string>>

export const MIN_PASSWORD = 8
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Mistakes the person can fix get attached to the field they concern ("form" means
 * the form as a whole, such as a wrong email-and-password pair). Anything else
 * returns null and becomes a toast (lib/notify.ts).
 */
function toFieldErrors(error: AuthError): FieldErrors | null {
  switch (error.code) {
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return { email: "There's already an account with this email. Log in instead." }
    case "INVALID_EMAIL":
      return { email: "Please enter a valid email address." }
    case "INVALID_EMAIL_OR_PASSWORD":
    case "INVALID_PASSWORD":
    case "CREDENTIAL_ACCOUNT_NOT_FOUND":
      return { form: "Wrong email or password." }
    case "PASSWORD_TOO_SHORT":
      return { password: `Use at least ${MIN_PASSWORD} characters.` }
    case "PASSWORD_TOO_LONG":
      return { password: "That password is too long." }
    case "INVALID_OTP":
    case "OTP_EXPIRED":
    case "TOO_MANY_ATTEMPTS":
      return { code: "That code didn't work. Check the latest email, or send a new code." }
    default:
      return null
  }
}

/** State and error routing shared by every auth form. */
export function useAuthForm() {
  const [errors, setErrors] = React.useState<FieldErrors>({})
  const [pending, setPending] = React.useState(false)

  return {
    errors,
    pending,
    /** Before a request: clears old errors and disables the form. */
    start() {
      setPending(true)
      setErrors({})
    },
    stop() {
      setPending(false)
    },
    /** Client-side validation. Returns true when there's nothing to report. */
    check(found: FieldErrors) {
      const clean = Object.fromEntries(Object.entries(found).filter(([, message]) => message)) as FieldErrors
      setErrors(clean)
      return Object.keys(clean).length === 0
    },
    /** A failed request: a field message when the person can fix it, otherwise a toast. */
    fail(error: AuthError, fallback: string) {
      setPending(false)
      const fieldErrors = toFieldErrors(error)
      setErrors(fieldErrors ?? {})
      if (!fieldErrors) notifySystemError(error, fallback)
    },
    /** Typing in a field clears its message (and the form-wide one). */
    clear(field: FieldName) {
      setErrors((current) => (current[field] || current.form ? { ...current, [field]: undefined, form: undefined } : current))
    },
  }
}

/** Goes to the account page and says why. The toaster lives in the root layout, so it survives the navigation. */
export function useSignedIn() {
  const router = useRouter()
  /**
   * Call after a successful sign-in. Checks that the browser kept the session cookie before
   * moving on: if it didn't (Safari drops Neon Auth's Secure cookies on http://localhost, and
   * some browsers block cookies outright), the protected page would bounce straight back here
   * and the form would spin forever. Returns false in that case, after telling the person why.
   */
  return async (message: string, description?: string) => {
    const { data } = await attempt(() => authClient.getSession())
    if (!data?.session) {
      notify.error(
        "Your browser didn't keep you signed in.",
        "It blocked the sign-in cookie. Allow cookies for this site and try again."
      )
      return false
    }
    notify.success(message, description)
    // Back to the page that asked them to log in (?next=), otherwise the shop.
    router.replace(safeNext(new URLSearchParams(window.location.search).get("next")))
    router.refresh()
    return true
  }
}

export function readField(form: HTMLFormElement, name: string) {
  return String(new FormData(form).get(name) ?? "").trim()
}

export function validateEmail(email: string) {
  if (!email) return "Enter your email."
  if (!EMAIL_PATTERN.test(email)) return "Please enter a valid email address."
}

export function validateNewPassword(password: string) {
  if (!password) return "Choose a password."
  if (password.length < MIN_PASSWORD) return `Use at least ${MIN_PASSWORD} characters.`
}
