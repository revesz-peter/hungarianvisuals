import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { SignUpForm } from "@/components/auth/signup-form"
import { redirectIfSignedIn } from "@/lib/auth/session"

export const metadata: Metadata = {
  title: "Sign up · Hungarian Visuals",
  robots: { index: false },
}

export default async function SignUpPage({
  searchParams,
}: PageProps<"/signup">) {
  const { next } = await searchParams
  await redirectIfSignedIn(next)
  return (
    <AuthShell>
      <SignUpForm next={typeof next === "string" ? next : undefined} />
    </AuthShell>
  )
}
