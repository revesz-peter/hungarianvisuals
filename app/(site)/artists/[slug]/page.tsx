import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ArtistWorks } from "@/components/shop/artist-works"
import { PageIntro } from "@/components/shop/page-intro"
import { getArtist, printsBy } from "@/lib/catalog"
import { routes } from "@/lib/routes"

export async function generateMetadata({
  params,
}: PageProps<"/artists/[slug]">): Promise<Metadata> {
  const artist = getArtist((await params).slug)
  return {
    title: artist
      ? `${artist.name} · Hungarian Visuals`
      : "Artist not found · Hungarian Visuals",
  }
}

export default async function ArtistPage({
  params,
}: PageProps<"/artists/[slug]">) {
  const artist = getArtist((await params).slug)
  if (!artist) notFound()
  const works = printsBy(artist)

  return (
    <main className="mx-auto w-full max-w-360 flex-1 px-4 pt-6 sm:px-6">
      <PageIntro
        crumbs={[
          { label: "Artists", href: routes.artists },
          { label: artist.name },
        ]}
        title={artist.name}
      />
      <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
        {artist.discipline} · {artist.city}
      </p>
      <p className="mt-2 mb-8 max-w-2xl text-pretty">{artist.bio}</p>
      <ArtistWorks
        works={works}
        shareUrl={`https://hungarianvisuals.com${routes.artist(artist.slug)}`}
      />
    </main>
  )
}
