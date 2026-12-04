"use client"

import * as React from "react"

import { AuthCard, AuthLink } from "@/components/auth/auth-shell"
import { CodeField } from "@/components/auth/fields"
import { SubmitButton } from "@/components/auth/submit-button"
import { useAuthForm, useSignedIn } from "@/components/auth/use-auth-form"
import { FieldGroup } from "@/components/ui/field"
import { authClient } from "@/lib/auth/client"
import { attempt, notify } from "@/lib/notify"
import { routes } from "@/lib/routes"

/**
 * New accounts confirm their email before they can log in. Neon Auth emails a
 * 6-digit code on sign-up, and again when an unconfirmed account tries to log in.
 */
function VerifyEmail({
  email,
  password,
  onBack,
}: {
  email: string
  password: string
  onBack: () => void
}) {
  const signedIn = useSignedIn()
  const form = useAuthForm()
  const [code, setCode] = React.useState("")

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (
      !form.check({
        code: /^\d{6}$/.test(code)
          ? undefined
          : "Enter all 6 digits from the email.",
      })
    )
      return

    form.start()
    const verified = await attempt(() =>
      authClient.emailOtp.verifyEmail({ email, otp: code })
    )
    if (verified.error) {
      setCode("")
      return form.fail(verified.error, "We couldn't confirm your email.")
    }

    // Confirming signs the person in; if it didn't, log in with the password they just typed.
    const { data: session } = await attempt(() => authClient.getSession())
    if (!session?.user) {
      const login = await attempt(() =>
        authClient.signIn.email({ email, password })
      )
      if (login.error) {
        form.stop()
        notify.success("Email confirmed.", "Log in to continue.")
        return onBack()
      }
    }
    if (!(await signedIn("Email confirmed. Welcome!"))) form.stop()
  }

  async function resend() {
    form.start()
    setCode("")
    const sent = await attempt(() =>
      authClient.emailOtp.sendVerificationOtp({
        email,
        type: "email-verification",
      })
    )
    if (sent.error) return form.fail(sent.error, "We couldn't send a new code.")
    form.stop()
    notify.success("New code sent.", `Check ${email}, including spam.`)
  }

  return (
    <AuthCard
      eyebrow="Check your inbox"
      title="Confirm your email."
      description={
        <>
          We sent a 6-digit code to{" "}
          <span className="font-medium text-foreground">{email}</span>. It can
          take a minute, and sometimes lands in spam.
        </>
      }
      footer={
        // Signing up again with a registered email looks like success (so nobody can probe
        // for accounts), but no code is sent. Point those people to log in.
        <span>
          Already have an account?{" "}
          <AuthLink href={routes.login}>Log in instead</AuthLink>
        </span>
      }
    >
      <form onSubmit={onSubmit} noValidate>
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
          <SubmitButton pending={form.pending} pendingLabel="Checking…">
            Confirm email
          </SubmitButton>
          <div className="flex justify-center gap-5 text-sm text-muted-foreground">
            <button
              type="button"
              disabled={form.pending}
              onClick={resend}
              className="underline-offset-4 hover:text-foreground hover:underline disabled:opacity-50"
            >
              Send a new code
            </button>
            <button
              type="button"
              onClick={onBack}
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

export { VerifyEmail }
