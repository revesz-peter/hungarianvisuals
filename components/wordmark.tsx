import Link from "next/link"

import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

/** The logo: always home, the marketing page with the full shop navigation. */
function Wordmark({
  href = routes.home,
  className,
}: {
  href?: string
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn("font-sans text-[15px] font-semibold tracking-tight", className)}
    >
      <span className="text-foreground">Hungarian</span>{" "}
      <span className="text-muted-foreground">Visuals</span>
    </Link>
  )
}

export { Wordmark }
