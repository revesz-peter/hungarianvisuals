"use client"

import * as React from "react"
import { Link2 } from "lucide-react"

import { FramingPicker } from "@/components/shop/framing-picker"
import { PrintCard } from "@/components/shop/print-card"
import { Button } from "@/components/ui/button"
import type { FramingId, Print } from "@/lib/catalog"
import { notify } from "@/lib/notify"

/** An artist's prints with the framing picker, plus the shareable link artists post on Instagram. */
function ArtistWorks({
  works,
  shareUrl,
}: {
  works: Print[]
  shareUrl: string
}) {
  const [framing, setFraming] = React.useState<FramingId>("black")

  async function share() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      notify.success("Link copied.", shareUrl)
    } catch {
      notify.info("Copy this link:", shareUrl)
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
        <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {works.length} {works.length === 1 ? "print" : "prints"}
        </span>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="rounded-full" onClick={share}>
            <Link2 /> Share artist page
          </Button>
          <FramingPicker value={framing} onChange={setFraming} />
        </div>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-3 lg:grid-cols-4">
        {works.map((p) => (
          <li key={p.id}>
            <PrintCard print={p} framing={framing} />
          </li>
        ))}
      </ul>
    </>
  )
}

export { ArtistWorks }
