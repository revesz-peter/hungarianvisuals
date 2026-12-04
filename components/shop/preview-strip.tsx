"use client"

import { usePathname } from "next/navigation"
import { TriangleAlert } from "lucide-react"

import { PLAYFUL_COLORS } from "@/lib/colors"
import { PREVIEW_NOTE } from "@/lib/preview"
import { routes } from "@/lib/routes"

/** Shop pages only: collections, prints and search results. */
const shownOn = ["/collections", "/products", routes.search]

/** A slim, quiet strip under the navbar in the shop: the catalogue is sample art until Issue 01. */
function PreviewStrip() {
  const pathname = usePathname()
  if (!shownOn.some((path) => pathname.startsWith(path))) return null
  return (
    <div
      role="note"
      style={{
        backgroundColor: `color-mix(in oklch, ${PLAYFUL_COLORS[1]} 14%, transparent)`,
      }}
    >
      <p className="mx-auto flex max-w-360 items-start justify-center gap-2 px-4 py-1.5 text-center text-xs leading-relaxed text-pretty text-muted-foreground sm:px-6">
        <TriangleAlert
          className="mt-0.5 size-3.5 shrink-0"
          style={{ color: "oklch(0.62 0.14 75)" }}
          aria-hidden="true"
        />
        <span>{PREVIEW_NOTE}</span>
      </p>
    </div>
  )
}

export { PreviewStrip }
