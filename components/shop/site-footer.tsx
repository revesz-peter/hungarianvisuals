import Link from "next/link"

import { ColorTiles } from "@/components/color-tiles"
import { site } from "@/lib/site"
import { routes } from "@/lib/routes"

const columns = [
  {
    title: "Shop",
    links: [
      ["All prints", routes.shop],
      ["Issue 01", routes.collection("issue-01")],
      ["New in", routes.collection("new")],
      ["Search", routes.search],
    ],
  },
  {
    title: "Artists",
    links: [
      ["All artists", routes.artists],
      ["For artists", routes.join],
      ["About the project", `${routes.home}#features`],
    ],
  },
  {
    title: "Account",
    links: [
      ["Your account", routes.account],
      ["Orders", routes.orders],
      ["Saved prints", routes.saved],
    ],
  },
] as const

/** Same ending as the landing page: colour tiles and the big wordmark, plus shop links. */
function SiteFooter() {
  return (
    <footer className="mt-24 border-t">
      <div className="mx-auto max-w-360 px-4 pt-6 sm:px-6">
        <ColorTiles className="h-32 md:h-40" />
      </div>
      <div className="mx-auto grid max-w-360 gap-10 px-4 pt-10 pb-8 sm:px-6 md:grid-cols-[1fr_auto]">
        <p className="text-[clamp(2rem,5vw,3.5rem)] leading-none font-semibold tracking-tight">
          <span className="text-foreground">Hungarian</span>{" "}
          <span className="text-muted-foreground">Visuals</span>
        </p>
        <div className="grid grid-cols-3 gap-8 text-sm">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                {column.title}
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="hover:underline hover:underline-offset-4"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-360 px-4 pb-8 text-xs text-muted-foreground sm:px-6">
        © 2026 {site.name} · Budapest
      </div>
    </footer>
  )
}

export { SiteFooter }
