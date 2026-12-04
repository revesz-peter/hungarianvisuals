"use client"

import * as React from "react"

/** Placeholder launch moment for Issue 01 ("around February 2027" in the brief). Update when the date is fixed. */
const ISSUE_01_OPENS = new Date("2027-02-01T10:00:00+01:00")

function remaining(now: number) {
  const ms = Math.max(0, ISSUE_01_OPENS.getTime() - now)
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
  }
}

function Unit({ value, label }: { value: number | null; label: string }) {
  return (
    <span className="flex min-w-11 flex-col items-center rounded-md bg-background px-1.5 py-1 text-foreground">
      <span className="font-mono text-base leading-none tabular-nums">
        {value === null ? "--" : String(value).padStart(2, "0")}
      </span>
      <span className="mt-0.5 font-mono text-[8px] tracking-wider text-muted-foreground uppercase">
        {label}
      </span>
    </span>
  )
}

// A one-second clock shared by every subscriber. The server snapshot is 0 ("unknown"),
// so the countdown renders as dashes on the server and fills in after hydration.
let now = 0
let timer: number | undefined
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (timer === undefined) {
    const tick = () => {
      now = Date.now()
      listeners.forEach((l) => l())
    }
    timer = window.setInterval(tick, 1000)
    queueMicrotask(tick)
  }
  return () => {
    listeners.delete(listener)
    if (!listeners.size) {
      window.clearInterval(timer)
      timer = undefined
    }
  }
}

/** The black bar under the header on the landing page: a live countdown to Issue 01. */
function IssueBar() {
  const current = React.useSyncExternalStore(
    subscribe,
    () => now,
    () => 0
  )
  const t = current ? remaining(current) : null

  return (
    <div className="bg-foreground text-background">
      <div className="mx-auto flex max-w-360 items-center justify-center gap-x-4 px-4 py-2 sm:gap-x-5 sm:px-6">
        <p className="font-mono text-[11px] tracking-wider uppercase">
          Issue 01 opens in
        </p>
        <div className="flex items-center gap-1.5" aria-live="off" role="timer">
          <Unit value={t?.days ?? null} label="days" />
          <Unit value={t?.hours ?? null} label="hrs" />
          <Unit value={t?.minutes ?? null} label="min" />
          <Unit value={t?.seconds ?? null} label="sec" />
        </div>
      </div>
    </div>
  )
}

export { IssueBar }
