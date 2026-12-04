"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { authClient } from "@/lib/auth/client"
import { attempt, notify, notifySystemError } from "@/lib/notify"
import { routes } from "@/lib/routes"

/** Signs out, toasts, and sends the visitor back to the shop. */
function useSignOut() {
  const router = useRouter()
  const [pending, setPending] = React.useState(false)

  async function signOut() {
    setPending(true)
    const { error } = await attempt(() => authClient.signOut())
    if (error) {
      setPending(false)
      return notifySystemError(error, "We couldn't sign you out.")
    }
    notify.success("You're signed out.")
    router.replace(routes.shop)
    router.refresh()
  }

  return { signOut, pending }
}

function SignOutButton({ className }: { className?: string }) {
  const { signOut, pending } = useSignOut()
  return (
    <Button
      variant="outline"
      className={className}
      disabled={pending}
      onClick={signOut}
    >
      {pending ? "Signing out…" : "Sign out"}
    </Button>
  )
}

export { SignOutButton, useSignOut }
