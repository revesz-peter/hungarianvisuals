import Link from "next/link"

import { AnimatedHeadline } from "@/components/animated-headline"
import { ColorTiles } from "@/components/color-tiles"
import { Wordmark } from "@/components/wordmark"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

const points = [
  ["Save what you love", "Build a shortlist of prints before Issue 01 opens."],
  ["First in line", "Hear first when Issue 01 goes live in February 2027."],
  ["Fair to artists", "Every sale pays the artist a real royalty."],
]

/**
 * Split page for sign-up, log-in and password reset. Left: the landing page's voice
 * (issue badge, animated serif headline, numbered points, colour tiles). Right: the form.
 * On small screens only the form shows, with a strip of tiles underneath.
 */
// The landing page's line, on every auth page.
const HEADLINE = ["Maybe don’t buy", "mass-produced."]

function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <aside className="relative hidden flex-col justify-between gap-10 overflow-hidden border-r bg-muted/40 p-10 lg:flex xl:p-14">
        <Wordmark />
        <div className="max-w-lg">
          <Badge
            variant="outline"
            className="bg-background font-mono tracking-wider text-muted-foreground uppercase"
          >
            Issue 01 · February 2027
          </Badge>
          <AnimatedHeadline
            as="h2"
            seed={2}
            lines={HEADLINE}
            className="mt-6 font-heading text-[clamp(2.75rem,4.2vw,4.5rem)] leading-[0.98] tracking-[-0.02em] text-balance"
          />
          <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border bg-border">
            {points.map(([title, body], i) => (
              <li key={title} className="flex gap-5 bg-background px-6 py-4">
                <span className="pt-0.5 font-mono text-[11px] tracking-wider text-muted-foreground">
                  0{i + 1}
                </span>
                <div>
                  <p className="text-[15px] font-medium">{title}</p>
                  <p className="mt-0.5 text-sm text-pretty text-muted-foreground">
                    {body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <ColorTiles className="h-28" />
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="flex h-16 items-center justify-between px-6 lg:justify-end">
          <Wordmark className="lg:hidden" />
          <Link
            href={routes.shop}
            className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Back to shop
          </Link>
        </header>
        <main className="flex flex-1 items-center justify-center px-6 pt-6 pb-16">
          <div className="w-full max-w-md">{children}</div>
        </main>
        <ColorTiles className="mx-6 mb-6 h-16 lg:hidden" />
      </div>
    </div>
  )
}

/** The card every auth form sits in: eyebrow, serif title, description, footer link. */
function AuthCard({
  eyebrow,
  title,
  description,
  footer,
  children,
}: {
  eyebrow: string
  title: string
  description?: React.ReactNode
  footer?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Card className="gap-7 rounded-3xl bg-background shadow-sm [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(8)]">
      <CardHeader className="gap-3">
        <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {eyebrow}
        </p>
        <CardTitle>
          <h1 className="font-heading text-[clamp(2.25rem,5vw,3rem)] leading-none font-normal tracking-[-0.01em] text-balance">
            {title}
          </h1>
        </CardTitle>
        {description ? (
          <CardDescription className="text-[15px] text-pretty">
            {description}
          </CardDescription>
        ) : null}
      </CardHeader>
      <CardContent>{children}</CardContent>
      {footer ? (
        <CardFooter className="justify-center rounded-b-3xl bg-muted/40 text-sm text-muted-foreground">
          {footer}
        </CardFooter>
      ) : null}
    </Card>
  )
}

/** Small text link used in card footers and under forms. */
function AuthLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "text-foreground underline underline-offset-4 hover:no-underline",
        className
      )}
    >
      {children}
    </Link>
  )
}

export { AuthCard, AuthLink, AuthShell }
