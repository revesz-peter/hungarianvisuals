"use client"

import * as React from "react"
import { Check } from "lucide-react"

import { Artwork, Frame } from "@/components/shop/artwork"
import { getPrint, type Print } from "@/lib/catalog"
import { PLAYFUL_COLORS } from "@/lib/colors"
import { cn } from "@/lib/utils"

/** How long each step stays up before the tour moves on (paused while hovered). */
const STEP_MS = 6000

const enter =
  "animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-500 motion-reduce:animate-none"

/** Staggered entrance: each line of a visual comes in a beat after the one before. */
function Beat({
  at,
  className,
  children,
}: {
  at: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(enter, className)}
      style={{ animationDelay: `${at * 450}ms` }}
    >
      {children}
    </div>
  )
}

/** The example work the tour follows: "Inner Sun" by Emma R., from the sample catalogue. */
const work = getPrint("inner-sun") as Print

function ExampleWork({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Artwork print={work} />
    </div>
  )
}

function ApplyVisual() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Beat
        at={0}
        className="flex items-center gap-2 rounded-full border bg-background p-1.5 pl-4 text-sm"
      >
        <span className="flex-1 truncate text-muted-foreground">
          emma@mail.hu
        </span>
        <span className="rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
          Apply
        </span>
      </Beat>
      <Beat at={1.5} className="rounded-2xl border bg-background p-4">
        <p className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
          <span
            className="size-1.5 rounded-full"
            style={{ background: PLAYFUL_COLORS[0] }}
          />
          Invitation · Issue 01
        </p>
        <p className="mt-2 text-sm font-medium">Welcome, Emma.</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          You’re in. Upload your first works.
        </p>
      </Beat>
    </div>
  )
}

const checks = ["Resolution", "Aspect ratio", "Colour profile", "Originality"]

function UploadVisual() {
  return (
    <div className="w-full max-w-xs rounded-2xl border bg-background p-3">
      <Beat at={0} className="flex items-center gap-3">
        <ExampleWork className="w-10 shrink-0 rounded-sm" />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">inner-sun.tif</p>
          <p className="font-mono text-[10px] text-muted-foreground">
            8,268 × 11,811 px
          </p>
        </div>
      </Beat>
      <ul className="mt-3 divide-y border-t">
        {checks.map((check, i) => (
          <li key={check}>
            <Beat
              at={1 + i * 0.6}
              className="flex items-center justify-between py-2 text-xs"
            >
              {check}
              <span className="flex size-4 items-center justify-center rounded-full bg-foreground text-background">
                <Check className="size-2.5" strokeWidth={3} />
              </span>
            </Beat>
          </li>
        ))}
      </ul>
      <Beat
        at={3.8}
        className="mt-1 font-mono text-[10px] tracking-wider text-muted-foreground uppercase"
      >
        Sharp up to 70×100 cm
      </Beat>
    </div>
  )
}

function ReleaseVisual() {
  return (
    <div className="relative flex flex-col items-center">
      <Beat at={0} className="w-28 sm:w-32">
        <Frame framing="black">
          <ExampleWork />
        </Frame>
      </Beat>
      <Beat
        at={1.2}
        className="absolute -top-2 -left-14 rounded-full bg-foreground px-2.5 py-1 font-mono text-[10px] tracking-wider text-background uppercase"
      >
        Issue 01
      </Beat>
      <Beat
        at={1.8}
        className="absolute top-1/3 -right-16 rounded-full border bg-background px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase"
      >
        EN · HU · DE
      </Beat>
      <Beat at={2.4} className="mt-4 text-center">
        <p className="text-sm font-medium">{work.title}</p>
        <p className="text-xs text-muted-foreground">by {work.artist}</p>
      </Beat>
    </div>
  )
}

/** Example sales with made-up earnings, for illustration only. */
const sales = [
  ["50×70", "Berlin", "€14.40"],
  ["30×40", "Vienna", "€10.80"],
  ["70×100", "Budapest", "€19.20"],
]

function PaidVisual() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      {sales.map(([size, city, amount], i) => (
        <Beat
          key={city}
          at={i * 0.7}
          className="flex items-center gap-3 rounded-2xl border bg-background px-3 py-2.5"
        >
          <ExampleWork className="w-7 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium">
              {work.title} · {size}
            </p>
            <p className="text-[11px] text-muted-foreground">Sold in {city}</p>
          </div>
          <span className="text-sm font-medium tabular-nums">+{amount}</span>
        </Beat>
      ))}
      <Beat
        at={2.6}
        className="mt-1 flex items-center justify-between rounded-2xl bg-foreground px-4 py-3 text-background"
      >
        <span className="font-mono text-[10px] tracking-wider uppercase opacity-70">
          Paid to your bank
        </span>
        <span className="text-sm font-medium tabular-nums">€44.40</span>
      </Beat>
    </div>
  )
}

const steps = [
  {
    label: "Apply",
    title: "Apply with your email.",
    body: "We ask for a portfolio link and invite a small group of artists to each issue.",
    visual: ApplyVisual,
  },
  {
    label: "Upload",
    title: "Upload once.",
    body: "Every file is checked the moment it lands. You pick the sizes and price.",
    visual: UploadVisual,
  },
  {
    label: "Release",
    title: "We launch it in an issue.",
    body: "Room mockups, descriptions in three languages and a campaign shot by us.",
    visual: ReleaseVisual,
  },
  {
    label: "Get paid",
    title: "Get paid on every sale.",
    body: "Printed on demand, shipped across Europe. Your royalty goes straight to your bank.",
    visual: PaidVisual,
  },
]

/**
 * "How it works" as one card: four steps that play through on their own (paused on hover,
 * still with reduced motion), each with a small animated visual of that step.
 */
function ArtistTour({ className }: { className?: string }) {
  const [step, setStep] = React.useState(0)
  const current = steps[step]
  const Visual = current.visual

  return (
    <section
      aria-label="How it works"
      className={cn("group flex flex-col rounded-3xl bg-muted p-3", className)}
    >
      <div role="tablist" className="grid grid-cols-4 gap-2 px-1 pt-1">
        {steps.map((s, i) => (
          <button
            key={s.label}
            type="button"
            role="tab"
            aria-selected={i === step}
            onClick={() => setStep(i)}
            className={cn(
              "flex flex-col gap-2 rounded-lg py-1 text-left font-mono text-[10px] tracking-wider uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              i === step
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <span className="h-0.5 overflow-hidden rounded-full bg-foreground/10">
              {i < step ? (
                <span className="block h-full bg-foreground" />
              ) : i === step ? (
                <span
                  key={step}
                  className="block h-full origin-left bg-foreground group-hover:[animation-play-state:paused] motion-safe:animate-[hv-progress_var(--step)_linear_both]"
                  style={{ "--step": `${STEP_MS}ms` } as React.CSSProperties}
                  onAnimationEnd={() => setStep((step + 1) % steps.length)}
                />
              ) : null}
            </span>
            <span>
              0{i + 1}
              <span className="hidden sm:inline"> {s.label}</span>
            </span>
          </button>
        ))}
      </div>

      <div
        key={step}
        role="tabpanel"
        aria-label={current.label}
        className="mt-3 flex min-h-64 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-background/60 px-6 py-8"
      >
        <Visual />
      </div>

      <div key={`text-${step}`} className={cn(enter, "px-3 pt-4 pb-3")}>
        <h2 className="text-[15px] font-medium">{current.title}</h2>
        <p className="mt-1 text-sm text-pretty text-muted-foreground">
          {current.body}
        </p>
      </div>
    </section>
  )
}

export { ArtistTour }
