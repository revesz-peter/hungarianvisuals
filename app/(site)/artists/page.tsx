import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { FramedArtwork } from "@/components/shop/artwork"
import { PageIntro } from "@/components/shop/page-intro"
import { ButtonLink } from "@/components/button-link"
import { artists, printsBy } from "@/lib/catalog"
import { routes } from "@/lib/routes"

export const metadata: Metadata = { title: "Artists · Hungarian Visuals" }

export default function ArtistsPage() {
  return (
    <main className="mx-auto w-full max-w-360 flex-1 px-4 pt-6 sm:px-6">
      <PageIntro
        crumbs={[{ label: "Artists" }]}
        title="Artists"
        showTitle
      />

      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {artists.map((artist) => {
          const works = printsBy(artist)
          return (
            <li key={artist.slug}>
              <Link
                href={routes.artist(artist.slug)}
                className="group block rounded-3xl bg-muted p-5 transition-colors hover:bg-[color-mix(in_oklch,var(--muted),var(--foreground)_4%)]"
              >
                <div className="flex h-44 items-end justify-center gap-3 px-4">
                  {works.slice(0, 3).map((p, i) => (
                    <FramedArtwork
                      key={p.id}
                      print={p}
                      framing={(["black", "white", "oak"] as const)[i]}
                      className={
                        i === 1
                          ? "w-[30%] transition-transform group-hover:-translate-y-1"
                          : "w-[24%]"
                      }
                    />
                  ))}
                </div>
                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-heading text-3xl leading-none">
                      {artist.name}
                    </p>
                    <p className="mt-2 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                      {artist.discipline} · {artist.city} · {works.length}{" "}
                      {works.length === 1 ? "print" : "prints"}
                    </p>
                  </div>
                  <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </li>
          )
        })}
      </ul>

      <section className="mt-16 flex flex-col items-start gap-4 rounded-3xl border p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-heading text-4xl leading-none">
            Make work like this?
          </p>
          <p className="mt-2 text-muted-foreground">
            We&apos;re inviting a small group of founding artists for Issue 01.
            Apply with your email.
          </p>
        </div>
        <ButtonLink className="h-11 rounded-full px-6" href={routes.join}>
          Apply as an artist
        </ButtonLink>
      </section>
    </main>
  )
}
