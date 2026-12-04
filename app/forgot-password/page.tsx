import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"
import { redirectIfSignedIn } from "@/lib/auth/session"

export const metadata: Metadata = {
  title: "Reset password · Hungarian Visuals",
  robots: { index: false },
}

export default async function ForgotPasswordPage({
  searchParams,
}: PageProps<"/forgot-password">) {
  const { next } = await searchParams
  await redirectIfSignedIn(next)
  return (
    <AuthShell>
      <ForgotPasswordForm />
    </AuthShell>
  )
}
