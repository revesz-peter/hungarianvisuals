import { ArrowRight } from "lucide-react"

import { AnimatedHeadline } from "@/components/animated-headline"
import { Features } from "@/components/features"
import { WaitlistForm } from "@/components/waitlist-form"
import { IssueBar } from "@/components/shop/issue-bar"
import { PrintCard } from "@/components/shop/print-card"
import { ButtonLink } from "@/components/button-link"
import { Badge } from "@/components/ui/badge"
import { routes } from "@/lib/routes"
import { prints } from "@/lib/catalog"

const preview = prints.filter((p) => p.issue01).slice(0, 4)

function SectionHeading({
  title,
  children,
}: {
  /** One sentence per entry; each renders on its own line. */
  title: string[]
  children?: React.ReactNode
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <h2 className="font-heading text-[clamp(2.5rem,5vw,4rem)] leading-[1] tracking-[-0.01em] text-balance">
        {title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>
      {children ? (
        <p className="mt-5 text-base leading-relaxed text-pretty text-muted-foreground md:text-lg">
          {children}
        </p>
      ) : null}
    </div>
  )
}

export default function Page() {
  return (
    <>
      <IssueBar />

      <main className="flex-1">
        <section
          id="join"
          className="mx-auto flex max-w-6xl scroll-mt-24 flex-col items-center px-6 pt-12 pb-20 text-center md:pt-24 md:pb-28"
        >
          <Badge
            variant="outline"
            className="mb-6 font-mono tracking-wider text-muted-foreground uppercase md:mb-8"
          >
            Issue 01 · February 2027
          </Badge>

          <AnimatedHeadline
            hopOnTop
            // U+00A0 keeps "don’t buy" together when the line wraps on phones
            lines={[
              "Maybe don’t\u00a0buy mass-produced.",
              "Buy contemporary niche art.",
            ]}
            className="font-heading text-[clamp(2.5rem,6.2vw,5.5rem)] leading-[0.98] tracking-[-0.02em] text-balance"
          />

          <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground md:mt-8 md:text-lg">
            Affordable fine-art prints by emerging Hungarian artists, graphic
            designers and photographers. Art nobody else has on their wall.
          </p>

          <WaitlistForm className="mt-8 md:mt-10" />

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <ButtonLink
              href={routes.shop}
              variant="outline"
              className="h-11 rounded-full px-6 text-[15px]"
            >
              Explore all prints <ArrowRight />
            </ButtonLink>
            <ButtonLink
              href={routes.join}
              variant="ghost"
              className="h-11 rounded-full px-5 text-[15px]"
            >
              Are you an artist? Apply here
            </ButtonLink>
          </div>
        </section>

        <section
          id="issue-01"
          className="mx-auto max-w-360 scroll-mt-16 border-t px-4 py-20 sm:px-6 md:py-32"
        >
          <SectionHeading
            title={["Art nobody else", "has on their wall."]}
          >
            A first look at the kind of art coming in February. Browse it now,
            no account needed.
          </SectionHeading>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-4">
            {preview.map((print) => (
              <li key={print.id}>
                <PrintCard print={print} framing="black" />
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink
              href={routes.collection("issue-01")}
              className="h-11 rounded-full px-6"
            >
              See all of Issue 01 <ArrowRight />
            </ButtonLink>
            <ButtonLink
              href={routes.shop}
              variant="outline"
              className="h-11 rounded-full px-6"
            >
              Shop all prints
            </ButtonLink>
          </div>
        </section>

        <section
          id="features"
          className="mx-auto max-w-6xl scroll-mt-16 border-t px-6 py-20 md:py-40"
        >
          <SectionHeading
            title={["Curated like a gallery.", "Priced like a poster shop."]}
          >
            Most homes have the same mass-market posters, and original art costs
            too much. We bring you the Hungarian scene nobody else covers.
          </SectionHeading>
          <Features />
        </section>

        <section className="border-t">
          <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-20 text-center md:py-40">
            <AnimatedHeadline
              as="h2"
              trigger="view"
              seed={1}
              lines={["Be first in line", "for Issue 01."]}
              className="font-heading text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-[-0.01em] text-balance"
            />
            <p className="mt-5 max-w-md text-base text-pretty text-muted-foreground md:text-lg">
              Join the waitlist and get early access to Issue 01 in February
              2027.
            </p>
            <WaitlistForm className="mt-8 md:mt-10" />
          </div>
        </section>
      </main>
    </>
  )
}
