"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { joinWaitlist, type WaitlistState } from "@/app/actions/waitlist"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const initialState: WaitlistState = { status: "idle" }

function WaitlistForm({
  role = "buyer",
  cta = "Join the waitlist",
  success = "You're on the list. We'll email you when the first drop lands.",
  className,
}: {
  role?: "buyer" | "artist"
  cta?: string
  success?: string
  className?: string
}) {
  const [state, formAction, pending] = React.useActionState(joinWaitlist, initialState)
  const id = React.useId()

  if (state.status === "success") {
    return (
      <p
        role="status"
        className={cn(
          "flex min-h-11 items-center justify-center gap-2 text-[15px] text-foreground",
          className
        )}
      >
        <Check className="size-4" aria-hidden="true" />
        {success}
      </p>
    )
  }

  const errorId = `${id}-error`

  return (
    <form action={formAction} className={cn("w-full max-w-md", className)} noValidate>
      <input type="hidden" name="role" value={role} />
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <Input
          id={id}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="you@email.com"
          defaultValue={state.email}
          aria-invalid={state.status === "error" || undefined}
          aria-describedby={state.status === "error" ? errorId : undefined}
          className="h-11 w-full rounded-full sm:flex-1 bg-background px-5 text-[15px] md:text-[15px]"
        />
        <Button
          type="submit"
          size="lg"
          disabled={pending}
          className="h-11 rounded-full px-6 text-[15px]"
        >
          {pending ? "Joining…" : cta}
        </Button>
      </div>
      <p id={errorId} aria-live="polite" className="mt-2 min-h-4 text-left text-xs text-destructive sm:pl-5">
        {state.status === "error" ? state.message : null}
      </p>
    </form>
  )
}

export { WaitlistForm }
