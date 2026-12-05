import type { Metadata } from "next"

import { ArtistTour } from "@/components/artist-tour"
import { WaitlistForm } from "@/components/waitlist-form"

export const metadata: Metadata = {
  title: "Join as an artist · Hungarian Visuals",
  description:
    "Applications for Issue 01 are open. Upload once: we print, ship and pay you a royalty on every sale.",
}

const steps = [
  ["Apply", "Leave your email. We ask for a portfolio and invite a few artists per issue."],
  ["Upload once", "Send high-resolution files. We check size and colour automatically."],
  ["We handle the rest", "Printing, shipping, tax and payments are all done for you."],
  ["Get paid", "A royalty on every sale, paid out automatically."],
]

const facts = [
  ["Royalty", "on every print sold"],
  ["€0", "to join, no stock"],
  ["EU-wide", "printing and shipping"],
]

/**
 * Artist applications for Issue 01 (/join); artists have no log-in yet. One screen: the
 * application and the steps on the left, a self-playing "how it works" card on the right.
 */
export default function JoinPage() {
  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-10 px-4 py-12 sm:px-6 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:gap-x-16 lg:gap-y-0 lg:py-10">
      {/* Phones stack sign-up, tour, details; desktop puts the tour beside both. */}
      <div className="flex flex-col lg:col-start-1 lg:row-start-1">
        <h1 className="font-heading text-4xl leading-none tracking-[-0.01em] text-balance md:text-5xl">
          <span className="block">Upload once.</span>
          <span className="block">We handle the rest.</span>
        </h1>
        <WaitlistForm
          role="artist"
          cta="Apply"
          success="Thanks! We'll contact you with next steps."
          className="mt-6 justify-start"
        />
      </div>

      <ArtistTour className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:min-h-[30rem] lg:self-center" />

      <div className="flex flex-col lg:col-start-1 lg:row-start-2 lg:mt-4">
        <ol className="divide-y border-y">
          {steps.map(([title, body], i) => (
            <li key={title} className="grid grid-cols-[2rem_1fr] py-2.5">
              <span className="pt-0.5 font-mono text-[11px] tracking-wider text-muted-foreground">
                0{i + 1}
              </span>
              <div>
                <h2 className="text-sm font-medium">{title}</h2>
                <p className="mt-0.5 text-sm leading-relaxed text-pretty text-muted-foreground">
                  {body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <dl className="mt-6 grid grid-cols-3 gap-2">
          {facts.map(([value, label], i) => (
            <div
              key={label}
              className="animate-in rounded-2xl border p-3 duration-500 fill-mode-both fade-in slide-in-from-bottom-2 motion-reduce:animate-none"
              style={{ animationDelay: `${200 + i * 120}ms` }}
            >
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block font-heading text-2xl leading-none">
                  {value}
                </span>
                <span className="mt-1.5 block text-xs leading-snug text-muted-foreground">
                  {label}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-pretty text-muted-foreground">
          Limited editions are possible too. We arrange the details, such as
          edition size and pricing, with each artist individually.
        </p>
      </div>
    </main>
  )
}
