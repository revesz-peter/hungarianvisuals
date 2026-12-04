import type { Metadata } from "next"

import { AuthShell } from "@/components/auth/auth-shell"
import { LoginForm } from "@/components/auth/login-form"
import { redirectIfSignedIn } from "@/lib/auth/session"

export const metadata: Metadata = {
  title: "Log in · Hungarian Visuals",
  robots: { index: false },
}

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next } = await searchParams
  await redirectIfSignedIn(next)
  return (
    <AuthShell>
      <LoginForm next={typeof next === "string" ? next : undefined} />
    </AuthShell>
  )
}
