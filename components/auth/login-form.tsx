"use client"

import * as React from "react"
import Link from "next/link"

import { AuthCard, AuthLink } from "@/components/auth/auth-shell"
import { FormMessage, PasswordField, TextField } from "@/components/auth/fields"
import { SubmitButton } from "@/components/auth/submit-button"
import {
  readField,
  useAuthForm,
  useSignedIn,
  validateEmail,
} from "@/components/auth/use-auth-form"
import { VerifyEmail } from "@/components/auth/verify-email"
import { FieldGroup } from "@/components/ui/field"
import { authClient } from "@/lib/auth/client"
import { attempt, notify } from "@/lib/notify"
import { routes, withNext } from "@/lib/routes"

function LoginForm({ next }: { next?: string }) {
  const signedIn = useSignedIn()
  const form = useAuthForm()
  const [verify, setVerify] = React.useState<{
    email: string
    password: string
  } | null>(null)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = readField(event.currentTarget, "email").toLowerCase()
    const password = String(
      new FormData(event.currentTarget).get("password") ?? ""
    )

    const valid = form.check({
      email: validateEmail(email),
      password: password ? undefined : "Enter your password.",
    })
    if (!valid) return

    form.start()
    const { error } = await attempt(() =>
      authClient.signIn.email({ email, password })
    )
    if (error?.code === "EMAIL_NOT_VERIFIED") {
      // Right password, unconfirmed email: Neon Auth has just emailed a fresh code.
      form.stop()
      notify.info(
        "Confirm your email first.",
        `We sent a new code to ${email}.`
      )
      return setVerify({ email, password })
    }
    if (error) return form.fail(error, "We couldn't log you in.")
    // Stop the spinner only if the session didn't stick; otherwise the page is leaving.
    if (!(await signedIn("Welcome back."))) form.stop()
  }

  if (verify) return <VerifyEmail {...verify} onBack={() => setVerify(null)} />

  return (
    <AuthCard
      eyebrow="Welcome back"
      title="Log in."
      description="Pick up where you left off: your saved prints and Issue 01 updates."
      footer={
        <span>
          New here?{" "}
          <AuthLink href={withNext(routes.signup, next)}>
            Create an account
          </AuthLink>
        </span>
      }
    >
      <form onSubmit={onSubmit} noValidate>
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
          <PasswordField
            label="Password"
            name="password"
            autoComplete="current-password"
            error={form.errors.password}
            onChange={() => form.clear("password")}
            aside={
              <Link
                href={routes.forgotPassword}
                className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Forgot password?
              </Link>
            }
          />
          <FormMessage>{form.errors.form}</FormMessage>
          <SubmitButton pending={form.pending} pendingLabel="Logging in…">
            Log in
          </SubmitButton>
        </FieldGroup>
      </form>
    </AuthCard>
  )
}

export { LoginForm }
