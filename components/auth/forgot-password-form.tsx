"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { AuthCard, AuthLink } from "@/components/auth/auth-shell"
import { CodeField, PasswordField, TextField } from "@/components/auth/fields"
import { SubmitButton } from "@/components/auth/submit-button"
import {
  MIN_PASSWORD,
  readField,
  useAuthForm,
  useSignedIn,
  validateEmail,
  validateNewPassword,
} from "@/components/auth/use-auth-form"
import { FieldGroup } from "@/components/ui/field"
import { authClient } from "@/lib/auth/client"
import { attempt, notify } from "@/lib/notify"
import { routes } from "@/lib/routes"

/** Step 1: email a 6-digit code. Step 2: the code plus a new password, then log in. */
function ForgotPasswordForm() {
  const router = useRouter()
  const signedIn = useSignedIn()
  const form = useAuthForm()
  const [email, setEmail] = React.useState<string | null>(null)
  const [code, setCode] = React.useState("")

  async function sendCode(to: string, again = false) {
    form.start()
    // Answers the same whether or not the account exists, so it never reveals who has one.
    const sent = await attempt(() =>
      authClient.emailOtp.sendVerificationOtp({
        email: to,
        type: "forget-password",
      })
    )
    if (sent.error) return form.fail(sent.error, "We couldn't send a code.")
    form.stop()
    if (again) notify.success("New code sent.", `Check ${to}, including spam.`)
    setEmail(to)
  }

  async function onEmail(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const to = readField(event.currentTarget, "email").toLowerCase()
    if (!form.check({ email: validateEmail(to) })) return
    await sendCode(to)
  }

  async function onReset(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!email) return
    const password = String(
      new FormData(event.currentTarget).get("password") ?? ""
    )
    const valid = form.check({
      code: /^\d{6}$/.test(code)
        ? undefined
        : "Enter all 6 digits from the email.",
      password: validateNewPassword(password),
    })
    if (!valid) return

    form.start()
    const reset = await attempt(() =>
      authClient.emailOtp.resetPassword({ email, otp: code, password })
    )
    if (reset.error)
      return form.fail(reset.error, "We couldn't reset your password.")

    const login = await attempt(() =>
      authClient.signIn.email({ email, password })
    )
    if (login.error) {
      form.stop()
      notify.success("Password changed.", "Log in with your new password.")
      return router.push(routes.login)
    }
    if (!(await signedIn("Password changed.", "You're logged in."))) form.stop()
  }

  const footer = (
    <span>
      Remembered it? <AuthLink href={routes.login}>Back to log in</AuthLink>
    </span>
  )

  if (!email) {
    return (
      <AuthCard
        eyebrow="Forgot password"
        title="Reset it."
        description="Enter the email you signed up with. We'll send a 6-digit code to set a new password."
        footer={footer}
      >
        <form onSubmit={onEmail} noValidate>
          <FieldGroup>
            <TextField
              label="Email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoFocus
              placeholder="you@email.com"
              error={form.errors.email}
              onChange={() => form.clear("email")}
            />
            <SubmitButton pending={form.pending} pendingLabel="Sending…">
              Email me a code
            </SubmitButton>
          </FieldGroup>
        </form>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      eyebrow="Check your inbox"
      title="Choose a new password."
      description={
        <>
          If there&apos;s an account for{" "}
          <span className="font-medium text-foreground">{email}</span>, a
          6-digit code is on its way.
        </>
      }
      footer={footer}
    >
      <form onSubmit={onReset} noValidate>
        <FieldGroup>
          <CodeField
            value={code}
            onChange={(value) => {
              setCode(value)
              form.clear("code")
            }}
            error={form.errors.code}
            disabled={form.pending}
          />
          <PasswordField
            label="New password"
            name="password"
            autoComplete="new-password"
            minLength={MIN_PASSWORD}
            description={`At least ${MIN_PASSWORD} characters.`}
            error={form.errors.password}
            onChange={() => form.clear("password")}
          />
          <SubmitButton pending={form.pending} pendingLabel="Saving…">
            Set new password
          </SubmitButton>
          <div className="flex justify-center gap-5 text-sm text-muted-foreground">
            <button
              type="button"
              disabled={form.pending}
              onClick={() => sendCode(email, true)}
              className="underline-offset-4 hover:text-foreground hover:underline disabled:opacity-50"
            >
              Send a new code
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail(null)
                setCode("")
              }}
              className="underline-offset-4 hover:text-foreground hover:underline"
            >
              Use another email
            </button>
          </div>
        </FieldGroup>
      </form>
    </AuthCard>
  )
}

export { ForgotPasswordForm }
