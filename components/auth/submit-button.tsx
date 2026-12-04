"use client"

import { ArrowRight, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"

function SubmitButton({
  pending,
  pendingLabel,
  children,
}: {
  pending: boolean
  pendingLabel: string
  children: string
}) {
  return (
    <Button
      type="submit"
      size="lg"
      disabled={pending}
      className="group h-11 w-full rounded-full px-6 text-[15px]"
    >
      {pending ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          {pendingLabel}
        </>
      ) : (
        <>
          {children}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </>
      )}
    </Button>
  )
}

export { SubmitButton }
