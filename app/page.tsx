import Link from "next/link"

import { AnimatedHeadline } from "@/components/animated-headline"
import { ColorTiles } from "@/components/color-tiles"
import { ArtistSteps, Features } from "@/components/features"
import { WaitlistForm } from "@/components/waitlist-form"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { site } from "@/lib/site"

function Wordmark() {
  return (
    <Link href="/" className="text-[15px] font-semibold tracking-tight">
      <span className="text-foreground">Hungarian</span>{" "}
      <span className="text-muted-foreground">Visuals</span>
    </Link>
  )
}

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  /** One sentence per entry; each renders on its own line. */
  title: string[]
  children?: React.ReactNode
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">{eyebrow}</p>
      <h2 className="mt-4 font-heading text-[clamp(2.5rem,5vw,4rem)] leading-[1] tracking-[-0.01em] text-balance">
        {title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>
      {children ? (
        <p className="mt-5 text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">{children}</p>
      ) : null}
    </div>
  )
}

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
          <Wordmark />
          <Button variant="outline" size="sm" nativeButton={false} render={<a href="#join" />}>
            Join the waitlist
          </Button>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-16 pb-20 text-center md:pt-32 md:pb-32">
          <Badge variant="outline" className="mb-6 font-mono tracking-wider md:mb-8 text-muted-foreground uppercase">
            First drop · February 2027
          </Badge>

          <AnimatedHeadline
            hopOnTop
            //   keeps "don’t buy" together when the line wraps on phones
            lines={["Maybe don’t buy mass-produced.", "Buy contemporary niche art."]}
            className="font-heading text-[clamp(2.5rem,6.2vw,5.5rem)] leading-[0.98] tracking-[-0.02em] text-balance"
          />

          <p className="mt-6 max-w-xl text-base leading-relaxed md:mt-8 md:text-lg text-pretty text-muted-foreground">
            Affordable fine-art prints by emerging Hungarian artists, graphic
            designers and photographers. Art nobody else has on their wall.
          </p>

          <WaitlistForm className="mt-8 md:mt-10" />
          <p className="text-xs text-muted-foreground">One email when the first drop lands. No spam.</p>
        </section>

        <section id="features" className="mx-auto max-w-6xl scroll-mt-16 border-t px-6 py-20 md:py-40">
          <SectionHeading eyebrow="Why Hungarian Visuals" title={["Curated like a gallery.", "Priced like a poster shop."]}>
            Most homes have the same mass-market posters, and original art costs
            too much. We bring you the Hungarian scene nobody else covers.
          </SectionHeading>
          <Features />
        </section>

        <section id="artists" className="mx-auto max-w-6xl scroll-mt-16 border-t px-6 py-20 md:py-40">
          <SectionHeading eyebrow="For artists" title={["Upload once.", "We handle the rest."]}>
            We&apos;re looking for founding artists, graphic designers and
            photographers from Hungary for the first drop.
          </SectionHeading>
          <ArtistSteps />
          <div className="mt-8 flex justify-center md:mt-10">
            <WaitlistForm
              role="artist"
              cta="Apply as an artist"
              success="Thanks! We'll be in touch about the first drop."
            />
          </div>
        </section>

        <section id="join" className="scroll-mt-16 border-t">
          <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center md:py-40">
            <AnimatedHeadline
              as="h2"
              trigger="view"
              seed={1}
              lines={["Be first in line", "for Drop 01."]}
              className="font-heading text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-[-0.01em] text-balance"
            />
            <p className="mt-5 max-w-md text-base text-pretty text-muted-foreground md:text-lg">
              Join the waitlist and get early access to the first drop in
              February 2027.
            </p>
            <WaitlistForm className="mt-8 md:mt-10" />
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-6 pt-6">
          <ColorTiles className="h-40 md:h-52" />
        </div>
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 pt-10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-[clamp(2rem,5vw,3.5rem)] leading-none font-semibold tracking-tight">
            <span className="text-foreground">Hungarian</span>{" "}
            <span className="text-muted-foreground">Visuals</span>
          </p>
          <a href="#artists" className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
            Are you an artist? Apply for the first drop
          </a>
        </div>
        <div className="mx-auto w-full max-w-6xl px-6 pb-8 text-xs text-muted-foreground">
          <span>© 2026 {site.name} · Budapest</span>
        </div>
      </footer>
    </div>
  )
}
