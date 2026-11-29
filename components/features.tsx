import { Check, Search } from "lucide-react"

/* Grey UI sketches only — no artwork is shown on the landing page. */

function DropsVisual() {
  const drops = [
    { n: "01", label: "February 2027", state: "Next" },
    { n: "02", label: "Spring 2027", state: "Soon" },
    { n: "03", label: "Summer 2027", state: "Soon" },
  ]
  return (
    <div className="w-full max-w-60 divide-y rounded-2xl border bg-background font-mono text-[11px] tracking-wider uppercase shadow-sm">
      {drops.map((d, i) => (
        <div key={d.n} className="flex items-center justify-between gap-3 px-4 py-3">
          <span className={i === 0 ? "text-foreground" : "text-muted-foreground"}>Drop {d.n}</span>
          <span className="text-muted-foreground">{d.label}</span>
          <span className={i === 0 ? "size-1.5 rounded-full bg-foreground" : "size-1.5 rounded-full bg-foreground/20"} />
        </div>
      ))}
    </div>
  )
}

function SearchVisual() {
  return (
    <div className="w-full max-w-64">
      <div className="flex items-center gap-2 rounded-full border bg-background px-4 py-2.5 text-xs shadow-sm">
        <Search className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <span className="truncate">a moody photo with deep green tones</span>
        <span className="-ml-1 h-3.5 w-px shrink-0 animate-pulse bg-foreground" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="aspect-[3/4] rounded-md bg-foreground/[0.07]" />
        ))}
      </div>
    </div>
  )
}

function RoomVisual() {
  return (
    <svg viewBox="0 0 240 160" className="w-full max-w-64 text-foreground" fill="none" aria-hidden="true">
      <line x1="10" y1="140" x2="230" y2="140" stroke="currentColor" strokeOpacity=".25" />
      <rect x="86" y="22" width="68" height="52" rx="2" stroke="currentColor" strokeOpacity=".55" strokeDasharray="4 4" />
      <path d="M120 40v16M112 48h16" stroke="currentColor" strokeOpacity=".55" />
      <path d="M60 140v-26a8 8 0 0 1 8-8h104a8 8 0 0 1 8 8v26" stroke="currentColor" strokeOpacity=".4" />
      <path d="M52 140v-20a6 6 0 0 1 12 0v6h112v-6a6 6 0 0 1 12 0v20" stroke="currentColor" strokeOpacity=".4" />
      <path d="M204 140V70m-10 0h20l-4-16h-12Z" stroke="currentColor" strokeOpacity=".3" />
      <path d="M30 140v-18m-8 0h16" stroke="currentColor" strokeOpacity=".3" />
    </svg>
  )
}

function GalleryWallVisual() {
  const frames = [
    { x: 30, y: 26, w: 52, h: 70, label: "50×70" },
    { x: 92, y: 26, w: 40, h: 30, label: "30×20" },
    { x: 92, y: 66, w: 40, h: 50, label: "30×40" },
    { x: 142, y: 36, w: 64, h: 80, label: "50×70" },
  ]
  return (
    <svg viewBox="0 0 236 140" className="w-full max-w-64 text-foreground" fill="none" aria-hidden="true">
      {frames.map((f, i) => (
        <g key={i}>
          <rect x={f.x} y={f.y} width={f.w} height={f.h} rx="1.5" stroke="currentColor" strokeOpacity=".45" />
          <rect x={f.x + 5} y={f.y + 5} width={f.w - 10} height={f.h - 10} className="fill-foreground/[0.06]" />
        </g>
      ))}
      <text x="30" y="132" className="fill-muted-foreground font-mono" fontSize="8" letterSpacing="1">
        SET OF 4 · WORKS TOGETHER
      </text>
    </svg>
  )
}

function QualityVisual() {
  const specs = [
    ["Paper", "Fine-art, archival"],
    ["Inks", "Pigment-based"],
    ["Printed", "Budapest & EU"],
    ["Framing", "Optional"],
  ]
  return (
    <dl className="w-full max-w-60 divide-y rounded-2xl border bg-background font-mono text-[11px] tracking-wider uppercase shadow-sm">
      {specs.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-3 px-4 py-2.5">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="text-right whitespace-nowrap">{v}</dd>
        </div>
      ))}
    </dl>
  )
}

function ArtistShareVisual() {
  return (
    <div className="w-full max-w-60 rounded-2xl border bg-background p-4 text-left shadow-sm">
      <div className="flex items-center justify-between font-mono text-[10px] tracking-wider text-muted-foreground uppercase">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-foreground" />
          New sale
        </span>
        <span>Just now</span>
      </div>
      <p className="mt-3 text-sm">Your print just sold in Vienna.</p>
      <div className="mt-3 flex items-center gap-1.5 border-t pt-3 text-xs text-muted-foreground">
        <Check className="size-3.5" aria-hidden="true" />
        Royalty paid out automatically
      </div>
    </div>
  )
}

const features = [
  {
    title: "Curated drops",
    body: "Small, themed releases from emerging Hungarian artists, designers and photographers. Picked by hand, never an endless feed.",
    visual: <DropsVisual />,
  },
  {
    title: "Describe it, find it",
    body: "Search the way you talk, in Hungarian, English or German. Tell us the mood, colours and room, and we'll find the prints that fit.",
    visual: <SearchVisual />,
  },
  {
    title: "See it on your wall",
    body: "Upload a photo of your room. We read its colours and style, suggest prints that fit and show them on your own wall before you buy.",
    visual: <RoomVisual />,
  },
  {
    title: "Gallery walls that work",
    body: "Get sets of two to four prints that belong together, with sizes that fit your wall.",
    visual: <GalleryWallVisual />,
  },
  {
    title: "Fine-art quality",
    body: "Archival prints on fine-art paper, made to order by professional print labs. Priced like a poster shop.",
    visual: <QualityVisual />,
  },
  {
    title: "Fair to artists",
    body: "Artists earn a royalty on every sale, well above typical print-on-demand marketplaces, and get paid out automatically.",
    visual: <ArtistShareVisual />,
  },
]

function Features() {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden">
      {features.map((f) => (
        <article key={f.title} className="flex w-[86%] shrink-0 snap-start flex-col rounded-3xl bg-muted p-3 sm:w-auto">
          <div className="flex aspect-[4/3] items-center justify-center rounded-2xl p-4 sm:p-6">{f.visual}</div>
          <div className="px-4 pt-2 pb-5">
            <h3 className="text-[15px] font-medium">{f.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">{f.body}</p>
          </div>
        </article>
      ))}
    </div>
  )
}

const artistSteps = [
  ["Upload once", "Send high-resolution files. We check resolution, aspect ratio and colour profile automatically."],
  ["We handle the rest", "Mockups, printing, packaging, shipping, tax and international payments are all done for you."],
  ["Get paid automatically", "Earnings are split and paid out automatically. A dashboard shows every sale, plus links to share your work."],
]

function ArtistSteps() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-3xl border bg-border md:grid-cols-3">
      {artistSteps.map(([title, body], i) => (
        <li key={title} className="bg-background p-6 md:p-8">
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground">0{i + 1}</span>
          <h3 className="mt-6 text-[15px] font-medium">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted-foreground">{body}</p>
        </li>
      ))}
    </ol>
  )
}

export { Features, ArtistSteps }
