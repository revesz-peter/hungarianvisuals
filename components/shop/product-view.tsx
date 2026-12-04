"use client"

import * as React from "react"
import Link from "next/link"
import {
  Check,
  Frame as FrameIcon,
  Paintbrush,
  Sofa,
  Sparkles,
  Truck,
} from "lucide-react"

import { FramedArtwork } from "@/components/shop/artwork"
import { FramingPicker } from "@/components/shop/framing-picker"
import {
  PrintCard,
  SaveButton,
  Tag,
  tagsFor,
} from "@/components/shop/print-card"
import { RoomScene } from "@/components/shop/room-scene"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  artistOf,
  describePrint,
  facetLabels,
  formatPrice,
  framingLabel,
  goesWellWith,
  mediumOf,
  printsBy,
  sizeLabel,
  unitPrice,
  type FramingId,
  type Print,
  type SizeId,
} from "@/lib/catalog"
import { routes } from "@/lib/routes"
import { addToBag, setBagOpen } from "@/lib/store"
import { cn } from "@/lib/utils"

const eyebrow =
  "font-mono text-[11px] tracking-wider text-muted-foreground uppercase"

/** The product page: viewer (alone or in a room), size and framing, add to bag, details, pairings. */
function ProductView({ print }: { print: Print }) {
  const artist = artistOf(print)
  const [size, setSize] = React.useState<SizeId>(
    print.size[Math.min(1, print.size.length - 1)]
  )
  const [framing, setFraming] = React.useState<FramingId>("black")
  const [view, setView] = React.useState<"print" | "room">("print")
  const price = unitPrice(print, size, framing)

  function add() {
    addToBag(print.id, size, framing)
    // The bag sheet opening is the confirmation (a toast would cover its checkout button).
    setBagOpen(true)
  }

  const more = printsBy(artist).filter((p) => p.id !== print.id)

  return (
    <>
      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
        {/* Viewer */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          {view === "print" ? (
            <div className="flex aspect-[4/3] items-center justify-center rounded-3xl bg-muted p-[8%] sm:p-[10%]">
              {/* Sized by height: a 3:4 print plus frame and mount comes out near 0.8:1. */}
              <div
                className={
                  framing === "none"
                    ? "aspect-[3/4] h-full"
                    : "aspect-[0.795] h-full"
                }
              >
                <FramedArtwork print={print} framing={framing} />
              </div>
            </div>
          ) : (
            <RoomScene size={size}>
              <FramedArtwork print={print} framing={framing} />
            </RoomScene>
          )}
          <div className="mt-3 flex items-center justify-between">
            <ToggleGroup
              value={[view]}
              onValueChange={(v) => v[0] && setView(v[0] as "print" | "room")}
              variant="outline"
              spacing={1}
              aria-label="View"
            >
              <ToggleGroupItem
                value="print"
                className="rounded-full px-3.5 data-pressed:bg-foreground data-pressed:text-background"
              >
                <FrameIcon /> The print
              </ToggleGroupItem>
              <ToggleGroupItem
                value="room"
                className="rounded-full px-3.5 data-pressed:bg-foreground data-pressed:text-background"
              >
                <Sofa /> In a room
              </ToggleGroupItem>
            </ToggleGroup>
            {view === "room" ? (
              <p className="text-xs text-muted-foreground">
                Shown at real size: {sizeLabel(size)}
              </p>
            ) : null}
          </div>
        </div>

        {/* Buy box */}
        <div>
          <div className="flex flex-wrap gap-1.5">
            {tagsFor(print).map((tag) => (
              <Tag key={tag.label} solid={tag.solid}>
                {tag.label}
              </Tag>
            ))}
          </div>
          <h1 className="mt-4 font-heading text-[clamp(2.5rem,5vw,4rem)] leading-[0.95] tracking-[-0.02em] text-balance">
            {print.title}
          </h1>
          <p className="mt-3 text-lg">
            by{" "}
            <Link
              href={routes.artist(artist.slug)}
              className="underline underline-offset-4 hover:no-underline"
            >
              {artist.name}
            </Link>
            <span className="text-muted-foreground"> · {mediumOf(print)}</span>
          </p>
          <p className="mt-6 text-3xl tabular-nums">{formatPrice(price)}</p>

          <div className="mt-8">
            <p className={eyebrow}>Size</p>
            <RadioGroup
              value={size}
              onValueChange={(v) => setSize(v as SizeId)}
              className="mt-3 grid grid-cols-2 gap-2"
            >
              {print.size.map((s) => (
                <label
                  key={s}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition-colors hover:bg-muted",
                    size === s && "border-foreground"
                  )}
                >
                  <RadioGroupItem value={s} />
                  <span className="flex flex-col">
                    <span className="text-sm">{sizeLabel(s)}</span>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {formatPrice(unitPrice(print, s, framing))}
                    </span>
                  </span>
                </label>
              ))}
            </RadioGroup>
          </div>

          <div className="mt-6">
            <p className={eyebrow}>
              Framing{" "}
              <span className="normal-case">· {framingLabel(framing)}</span>
            </p>
            <div className="mt-3">
              <FramingPicker value={framing} onChange={setFraming} />
            </div>
          </div>

          <div className="mt-8 flex gap-2">
            <Button
              className="h-12 flex-1 rounded-full text-base"
              onClick={add}
            >
              Add to bag · {formatPrice(price)}
            </Button>
            <SaveButton
              print={print}
              className="size-12 border bg-background"
            />
          </div>

          <ul className="mt-6 flex flex-col gap-2 text-sm text-muted-foreground">
            {print.medium === "painting" ? (
              // Paintings sell as reproductions: say so before someone expects the original.
              <li className="flex items-start gap-2">
                <Paintbrush className="mt-0.5 size-4 shrink-0" />
                <span>
                  <span className="text-foreground">
                    A print of the painting, not the original.
                  </span>{" "}
                  The painting is scanned in high resolution and printed
                  as a giclée on fine-art paper, so colour and texture stay
                  close to the original.
                </span>
              </li>
            ) : null}
            <li className="flex items-center gap-2">
              <Truck className="size-4" /> Printed to order in Budapest. Ships
              in 5–8 working days.
            </li>
            <li className="flex items-center gap-2">
              <Check className="size-4" /> Museum-grade 300 g matte paper,
              archival inks.
            </li>
            <li className="flex items-center gap-2">
              <Sparkles className="size-4" /> {artist.name} earns a royalty on
              every sale.
            </li>
          </ul>

          <Accordion
            multiple
            defaultValue={["about"]}
            className="mt-8 border-t"
          >
            <AccordionItem value="about">
              <AccordionTrigger className="text-base">
                About the work
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>{describePrint(print)}</p>
                <dl className="mt-4 grid grid-cols-[7rem_1fr] gap-y-1.5 text-sm">
                  <dt>Style</dt>
                  <dd className="text-foreground">
                    {facetLabels("style", print.style).join(", ")}
                  </dd>
                  <dt>Colours</dt>
                  <dd className="text-foreground">
                    {facetLabels("colour", print.colour).join(", ")}
                  </dd>
                  <dt>Edition</dt>
                  <dd className="text-foreground">
                    {print.limited
                      ? `Limited, ${print.limited} signed prints`
                      : "Open edition"}
                  </dd>
                </dl>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="artist">
              <AccordionTrigger className="text-base">
                About {artist.name}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>
                  {artist.discipline}, {artist.city}. {artist.bio}
                </p>
                <Link
                  href={routes.artist(artist.slug)}
                  className="mt-3 inline-block text-foreground underline underline-offset-4"
                >
                  See all work by {artist.name}
                </Link>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping">
              <AccordionTrigger className="text-base">
                Shipping & returns
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Free shipping in the EU over €100, otherwise €7. Every print is
                made for you, so we replace anything that arrives damaged
                instead of taking returns. Framed prints come ready to hang.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      <GalleryWall print={print} framing={framing} />

      {more.length ? (
        <section className="mt-20">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-heading text-4xl">More by {artist.name}</h2>
            <Link
              href={routes.artist(artist.slug)}
              className="text-sm underline underline-offset-4"
            >
              Artist page
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-4">
            {more.map((p) => (
              <li key={p.id}>
                <PrintCard print={p} framing={framing} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  )
}

/** Gallery-wall builder (wireframe): this print plus two that go with it, added in one go. */
function GalleryWall({ print, framing }: { print: Print; framing: FramingId }) {
  const set = [print, ...goesWellWith(print)]
  const total = set.reduce((n, p) => n + unitPrice(p, p.size[0], framing), 0)

  function addSet() {
    set.forEach((p) => addToBag(p.id, p.size[0], framing))
    setBagOpen(true)
  }

  return (
    <section className="mt-20 grid items-center gap-8 rounded-3xl bg-muted p-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:p-10">
      <div className="flex items-end justify-center gap-[4%] px-[4%] py-6">
        {set.map((p, i) => (
          <Link
            key={p.id}
            href={routes.product(p.id)}
            className={cn(
              "transition-transform hover:-translate-y-1",
              i === 0 ? "w-[34%]" : "w-[26%]"
            )}
          >
            <FramedArtwork print={p} framing={framing} />
          </Link>
        ))}
      </div>
      <div>
        <p className={eyebrow}>Gallery wall</p>
        <h2 className="mt-3 font-heading text-4xl leading-none">
          Make it a wall.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Picked to go with {print.title}: shared colours and moods, by
          different artists. Smallest sizes, all{" "}
          {framingLabel(framing).toLowerCase()}.
        </p>
        <ul className="mt-4 flex flex-col gap-1 text-sm">
          {set.map((p) => (
            <li key={p.id} className="flex justify-between gap-4">
              <Link href={routes.product(p.id)} className="hover:underline">
                {p.title}{" "}
                <span className="text-muted-foreground">· {p.artist}</span>
              </Link>
              <span className="tabular-nums">
                {formatPrice(unitPrice(p, p.size[0], framing))}
              </span>
            </li>
          ))}
        </ul>
        <Button className="mt-6 h-11 rounded-full px-6" onClick={addSet}>
          Add all {set.length} · {formatPrice(total)}
        </Button>
      </div>
    </section>
  )
}

export { ProductView }
