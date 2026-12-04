"use client"

import * as React from "react"

import { AuthCard, AuthLink } from "@/components/auth/auth-shell"
import { FormMessage, PasswordField, TextField } from "@/components/auth/fields"
import { SubmitButton } from "@/components/auth/submit-button"
import {
  MIN_PASSWORD,
  readField,
  useAuthForm,
  useSignedIn,
  validateEmail,
  validateNewPassword,
} from "@/components/auth/use-auth-form"
import { VerifyEmail } from "@/components/auth/verify-email"
import { FieldGroup } from "@/components/ui/field"
import { authClient } from "@/lib/auth/client"
import { attempt } from "@/lib/notify"
import { routes, withNext } from "@/lib/routes"

function SignUpForm({ next }: { next?: string }) {
  const signedIn = useSignedIn()
  const form = useAuthForm()
  const [verify, setVerify] = React.useState<{
    email: string
    password: string
  } | null>(null)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = readField(event.currentTarget, "name")
    const email = readField(event.currentTarget, "email").toLowerCase()
    const password = String(
      new FormData(event.currentTarget).get("password") ?? ""
    )

    const valid = form.check({
      name: name ? undefined : "Tell us your name.",
      email: validateEmail(email),
      password: validateNewPassword(password),
    })
    if (!valid) return

    form.start()
    const { data, error } = await attempt(() =>
      authClient.signUp.email({ name, email, password })
    )
    if (error) return form.fail(error, "We couldn't create your account.")
    form.stop()
    // With email verification on, sign-up returns no session: confirm the email first.
    if (!data?.token) return setVerify({ email, password })
    await signedIn("Account created. Welcome!")
  }

  if (verify) return <VerifyEmail {...verify} onBack={() => setVerify(null)} />

  return (
    <AuthCard
      eyebrow="Create an account"
      title="Join the scene."
      description="Save the prints you love and hear first when Issue 01 lands."
      footer={
        <span>
          Already have an account?{" "}
          <AuthLink href={withNext(routes.login, next)}>Log in</AuthLink>
        </span>
      }
    >
      <form onSubmit={onSubmit} noValidate>
        <FieldGroup>
          <TextField
            label="Name"
            name="name"
            autoComplete="name"
            autoFocus
            placeholder="Your name"
            error={form.errors.name}
            onChange={() => form.clear("name")}
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@email.com"
            error={form.errors.email}
            onChange={() => form.clear("email")}
          />
          <PasswordField
            label="Password"
            name="password"
            autoComplete="new-password"
            minLength={MIN_PASSWORD}
            description={`At least ${MIN_PASSWORD} characters.`}
            error={form.errors.password}
            onChange={() => form.clear("password")}
          />
          <FormMessage>{form.errors.form}</FormMessage>
          <SubmitButton pending={form.pending} pendingLabel="Creating account…">
            Create account
          </SubmitButton>
        </FieldGroup>
      </form>
    </AuthCard>
  )
}

export { SignUpForm }
