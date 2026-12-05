/**
 * The print catalogue the shop layout renders.
 *
 * SAMPLE DATA: there is no real artwork yet. Titles and artists below are made up
 * to fill the layout, and each artwork is a placeholder SVG (components/shop/artwork.tsx).
 * Replace this module with database reads once artists upload real works.
 */

export const categories = [
  { id: "all", label: "All" },
  { id: "new", label: "New in" },
  { id: "issue-01", label: "Issue 01" },
  { id: "graphic", label: "Graphic design" },
  { id: "photography", label: "Photography" },
  { id: "illustration", label: "Illustration" },
  { id: "painting", label: "Painting" },
] as const

export const facets = {
  colour: [
    { id: "orange", label: "Orange", swatch: "oklch(0.72 0.19 45)" },
    { id: "yellow", label: "Yellow", swatch: "oklch(0.85 0.17 92)" },
    { id: "green", label: "Green", swatch: "oklch(0.72 0.18 150)" },
    { id: "blue", label: "Blue", swatch: "oklch(0.64 0.19 255)" },
    { id: "purple", label: "Purple", swatch: "oklch(0.6 0.22 300)" },
    { id: "pink", label: "Pink", swatch: "oklch(0.7 0.2 355)" },
    {
      id: "mono",
      label: "Black & white",
      swatch: "linear-gradient(135deg, #111 50%, #f4f4f2 50%)",
    },
  ],
  size: [
    { id: "a4", label: "A4 · 21×30 cm" },
    { id: "30x40", label: "30×40 cm" },
    { id: "50x70", label: "50×70 cm" },
    { id: "70x100", label: "70×100 cm" },
  ],
  style: [
    { id: "minimal", label: "Minimal" },
    { id: "bold", label: "Bold graphic" },
    { id: "typographic", label: "Typographic" },
    { id: "analogue", label: "Analogue photo" },
    { id: "abstract", label: "Abstract" },
    { id: "retro", label: "Retro" },
  ],
  room: [
    { id: "living", label: "Living room" },
    { id: "bedroom", label: "Bedroom" },
    { id: "kitchen", label: "Kitchen" },
    { id: "office", label: "Office" },
    { id: "hospitality", label: "Café & hospitality" },
  ],
  edition: [
    { id: "open", label: "Open edition" },
    { id: "limited", label: "Limited edition" },
  ],
} as const

export const sortOptions = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
] as const

export const framings = [
  { id: "none", label: "Unframed", surcharge: 0 },
  { id: "black", label: "Black frame", surcharge: 30 },
  { id: "white", label: "White frame", surcharge: 30 },
  { id: "oak", label: "Oak frame", surcharge: 40 },
] as const

export type CategoryId = (typeof categories)[number]["id"]
export type Medium = Exclude<CategoryId, "all" | "new" | "issue-01">
export type FacetKey = keyof typeof facets
export type SortId = (typeof sortOptions)[number]["id"]
export type FramingId = (typeof framings)[number]["id"]

export type ArtId =
  | "inner-sun"
  | "peace-sign"
  | "bauhaus"
  | "mandala"
  | "lotus-pose"
  | "swim"
  | "singing-bowl"
  | "summer-of-love"
  | "lemons"
  | "tie-dye"
  | "saffron-robes"
  | "prayer-flags"
  | "himalaya-blue"
  | "field"
  | "swell"
  | "incense"

export type Print = {
  id: string
  title: string
  artist: string
  medium: Medium
  /** Base price in euros for the smallest unframed size. */
  price: number
  addedDaysAgo: number
  issue01: boolean
  limited?: number
  /** Which placeholder artwork to draw (components/shop/artwork.tsx). */
  art: ArtId
  colour: (typeof facets.colour)[number]["id"][]
  size: (typeof facets.size)[number]["id"][]
  style: (typeof facets.style)[number]["id"][]
  room: (typeof facets.room)[number]["id"][]
}

export const prints: Print[] = [
  {
    id: "inner-sun",
    title: "Inner Sun",
    artist: "Emma R.",
    medium: "illustration",
    price: 39,
    addedDaysAgo: 2,
    issue01: true,
    art: "inner-sun",
    colour: ["orange", "yellow"],
    size: ["a4", "30x40", "50x70"],
    style: ["bold", "minimal"],
    room: ["living", "bedroom"],
  },
  {
    id: "peace-loudly",
    title: "Peace, Loudly",
    artist: "Bence T.",
    medium: "graphic",
    price: 35,
    addedDaysAgo: 5,
    issue01: true,
    art: "peace-sign",
    colour: ["pink", "orange", "purple"],
    size: ["a4", "30x40", "50x70"],
    style: ["bold", "retro"],
    room: ["living", "office"],
  },
  {
    id: "field-edge",
    title: "Field Edge",
    artist: "Gergő V.",
    medium: "photography",
    price: 45,
    addedDaysAgo: 4,
    issue01: true,
    art: "field",
    colour: ["mono"],
    size: ["50x70", "70x100"],
    style: ["analogue", "minimal"],
    room: ["bedroom", "office"],
  },
  {
    id: "lemons",
    title: "Lemons",
    artist: "Dóra M.",
    medium: "illustration",
    price: 37,
    addedDaysAgo: 6,
    issue01: true,
    limited: 50,
    art: "lemons",
    colour: ["yellow", "blue"],
    size: ["a4", "30x40"],
    style: ["minimal", "retro"],
    room: ["kitchen", "hospitality"],
  },
  {
    id: "mandala-no-7",
    title: "Mandala No. 7",
    artist: "Lili S.",
    medium: "painting",
    price: 42,
    addedDaysAgo: 1,
    issue01: true,
    limited: 25,
    art: "mandala",
    colour: ["purple", "orange"],
    size: ["30x40", "50x70"],
    style: ["abstract"],
    room: ["living", "hospitality"],
  },
  {
    id: "prayer-flags",
    title: "Prayer Flags, Wind",
    artist: "Anna K.",
    medium: "photography",
    price: 39,
    addedDaysAgo: 13,
    issue01: true,
    art: "prayer-flags",
    colour: ["blue", "yellow"],
    size: ["30x40", "50x70", "70x100"],
    style: ["analogue"],
    room: ["living", "hospitality"],
  },
  {
    id: "lotus-pose",
    title: "Lotus Pose",
    artist: "Márton B.",
    medium: "illustration",
    price: 37,
    addedDaysAgo: 8,
    issue01: true,
    art: "lotus-pose",
    colour: ["orange", "pink"],
    size: ["a4", "30x40", "50x70"],
    style: ["minimal"],
    room: ["bedroom", "living"],
  },
  {
    id: "tie-dye-spiral",
    title: "Tie-Dye Spiral",
    artist: "Emma R.",
    medium: "painting",
    price: 44,
    addedDaysAgo: 16,
    issue01: true,
    art: "tie-dye",
    colour: ["pink", "purple", "blue"],
    size: ["30x40", "50x70"],
    style: ["abstract", "retro"],
    room: ["bedroom", "hospitality"],
  },
  {
    id: "bauhaus-no-3",
    title: "Bauhaus No. 3",
    artist: "Bence T.",
    medium: "graphic",
    price: 35,
    addedDaysAgo: 9,
    issue01: false,
    art: "bauhaus",
    colour: ["orange", "yellow", "blue"],
    size: ["a4", "30x40", "50x70"],
    style: ["bold", "abstract"],
    room: ["office", "living"],
  },
  {
    id: "himalaya-blue",
    title: "Himalaya Blue",
    artist: "Anna K.",
    medium: "photography",
    price: 45,
    addedDaysAgo: 30,
    issue01: false,
    limited: 30,
    art: "himalaya-blue",
    colour: ["blue"],
    size: ["50x70", "70x100"],
    style: ["analogue", "minimal"],
    room: ["living", "office"],
  },
  {
    id: "singing-bowl",
    title: "Singing Bowl",
    artist: "Lili S.",
    medium: "painting",
    price: 42,
    addedDaysAgo: 17,
    issue01: false,
    art: "singing-bowl",
    colour: ["yellow", "orange"],
    size: ["30x40", "50x70"],
    style: ["abstract", "minimal"],
    room: ["kitchen", "hospitality"],
  },
  {
    id: "summer-of-love",
    title: "Summer of Love",
    artist: "Márton B.",
    medium: "graphic",
    price: 35,
    addedDaysAgo: 21,
    issue01: false,
    art: "summer-of-love",
    colour: ["orange", "pink", "yellow"],
    size: ["a4", "30x40", "50x70"],
    style: ["typographic", "retro"],
    room: ["hospitality", "kitchen"],
  },
  {
    id: "swim",
    title: "Swim",
    artist: "Anna K.",
    medium: "photography",
    price: 39,
    addedDaysAgo: 14,
    issue01: false,
    art: "swim",
    colour: ["blue", "green"],
    size: ["30x40", "50x70", "70x100"],
    style: ["analogue", "minimal"],
    room: ["bedroom", "hospitality"],
  },
  {
    id: "swell",
    title: "Swell",
    artist: "Dóra M.",
    medium: "graphic",
    price: 35,
    addedDaysAgo: 40,
    issue01: false,
    art: "swell",
    colour: ["mono"],
    size: ["a4", "30x40", "50x70"],
    style: ["bold", "abstract"],
    room: ["office", "living"],
  },
  {
    id: "incense",
    title: "Incense",
    artist: "Gergő V.",
    medium: "photography",
    price: 39,
    addedDaysAgo: 25,
    issue01: false,
    art: "incense",
    colour: ["mono"],
    size: ["30x40", "50x70"],
    style: ["analogue", "minimal"],
    room: ["bedroom", "office"],
  },
  {
    id: "saffron-robes",
    title: "Saffron Robes",
    artist: "Márton B.",
    medium: "painting",
    price: 42,
    addedDaysAgo: 7,
    issue01: false,
    art: "saffron-robes",
    colour: ["orange"],
    size: ["50x70", "70x100"],
    style: ["abstract", "bold"],
    room: ["living", "hospitality"],
  },
]

export const NEW_WITHIN_DAYS = 10

export type Filters = {
  category: CategoryId
  sort: SortId
} & { [K in FacetKey]: string[] }

export const emptyFilters: Filters = {
  category: "all",
  sort: "featured",
  colour: [],
  size: [],
  style: [],
  room: [],
  edition: [],
}

/** Reads filters from URL search params, so header menu links like /prints?style=minimal work. */
export function filtersFromParams(
  params: Record<string, string | string[] | undefined>
): Filters {
  const list = (key: string) => {
    const value = params[key]
    return (
      Array.isArray(value) ? value : value ? value.split(",") : []
    ).filter(Boolean)
  }
  const category = categories.find((c) => c.id === params.category)?.id ?? "all"
  const sort = sortOptions.find((s) => s.id === params.sort)?.id ?? "featured"
  return {
    category,
    sort,
    colour: list("colour"),
    size: list("size"),
    style: list("style"),
    room: list("room"),
    edition: list("edition"),
  }
}

export function applyFilters(all: Print[], filters: Filters): Print[] {
  const inCategory = (p: Print) => {
    switch (filters.category) {
      case "all":
        return true
      case "new":
        return p.addedDaysAgo <= NEW_WITHIN_DAYS
      case "issue-01":
        return p.issue01
      default:
        return p.medium === filters.category
    }
  }
  // Within one facet, any selected value matches; across facets, all must match.
  const matchesFacet = (values: readonly string[], selected: string[]) =>
    selected.length === 0 || selected.some((s) => values.includes(s))

  const result = all.filter(
    (p) =>
      inCategory(p) &&
      matchesFacet(p.colour, filters.colour) &&
      matchesFacet(p.size, filters.size) &&
      matchesFacet(p.style, filters.style) &&
      matchesFacet(p.room, filters.room) &&
      matchesFacet([p.limited ? "limited" : "open"], filters.edition)
  )

  switch (filters.sort) {
    case "newest":
      return [...result].sort((a, b) => a.addedDaysAgo - b.addedDaysAgo)
    case "price-asc":
      return [...result].sort((a, b) => a.price - b.price)
    case "price-desc":
      return [...result].sort((a, b) => b.price - a.price)
    default:
      return result
  }
}

export function activeFilterCount(filters: Filters) {
  return (Object.keys(facets) as FacetKey[]).reduce(
    (n, key) => n + filters[key].length,
    0
  )
}

export function formatPrice(euros: number) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(euros)
}

// ── Artists ──────────────────────────────────────────────────────────────────

export type Artist = {
  slug: string
  name: string
  city: string
  discipline: string
  bio: string
}

/** SAMPLE DATA, like the prints: made-up emerging artists, initials only. */
export const artists: Artist[] = [
  {
    slug: "emma-r",
    name: "Emma R.",
    city: "Budapest",
    discipline: "Illustrator & printmaker",
    bio: "Draws suns, lotuses and quiet figures in the flat colours of Tibetan thangka painting, then screen-prints them by hand.",
  },
  {
    slug: "anna-k",
    name: "Anna K.",
    city: "Budapest",
    discipline: "Photographer",
    bio: "Shoots colour film from high up: mountain ridges, prayer flags, swimming pools. Thin air and very blue water.",
  },
  {
    slug: "bence-t",
    name: "Bence T.",
    city: "Budapest",
    discipline: "Graphic designer",
    bio: "Recent design graduate. Loud, flat graphics: peace signs, Bauhaus geometry and 70s record sleeves.",
  },
  {
    slug: "dora-m",
    name: "Dóra M.",
    city: "Szeged",
    discipline: "Illustrator",
    bio: "Draws still lifes and optical patterns: lemons in a bowl, stripes that seem to move. Warm, a bit ironic, never kitsch.",
  },
  {
    slug: "gergo-v",
    name: "Gergő V.",
    city: "Budapest",
    discipline: "Photographer",
    bio: "Works in black and white: fields, forest edges and incense smoke. Anything quiet that moves slowly.",
  },
  {
    slug: "lili-s",
    name: "Lili S.",
    city: "Pécs",
    discipline: "Painter",
    bio: "Paints mandalas and singing bowls in gouache, slowly, as a kind of meditation, then scans them for print at full size.",
  },
  {
    slug: "marton-b",
    name: "Márton B.",
    city: "Debrecen",
    discipline: "Painter & designer",
    bio: "Moves between gouache and type. Yoga, summer festivals and saffron robes, reduced to colour.",
  },
]

export function artistOf(print: Print): Artist {
  return artists.find((a) => a.name === print.artist) ?? artists[0]
}

export function getArtist(slug: string) {
  return artists.find((a) => a.slug === slug)
}

export function printsBy(artist: Artist) {
  return prints.filter((p) => p.artist === artist.name)
}

export function getPrint(id: string) {
  return prints.find((p) => p.id === id)
}

// ── Pricing ──────────────────────────────────────────────────────────────────

export type SizeId = (typeof facets.size)[number]["id"]

/** Extra cost of each size over A4. A print's base price is for its smallest available size. */
const sizeStep: Record<SizeId, number> = {
  a4: 0,
  "30x40": 8,
  "50x70": 20,
  "70x100": 38,
}

export function unitPrice(print: Print, size: SizeId, framing: FramingId) {
  const smallest = print.size[0]
  const frame = framings.find((f) => f.id === framing)?.surcharge ?? 0
  return print.price + sizeStep[size] - sizeStep[smallest] + frame
}

/** "from €X": the smallest size with the chosen framing. */
export function fromPrice(print: Print, framing: FramingId) {
  return unitPrice(print, print.size[0], framing)
}

export function sizeLabel(size: SizeId) {
  return facets.size.find((s) => s.id === size)?.label ?? size
}

export function framingLabel(framing: FramingId) {
  return framings.find((f) => f.id === framing)?.label ?? framing
}

export const FREE_SHIPPING_FROM = 100
export const SHIPPING = 7

export function shippingFor(subtotal: number) {
  return subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING
}

/**
 * Gallery-wall builder (wireframe): prints that share a colour or style with this one,
 * by a different artist first. The real version ranks by image embeddings.
 */
export function goesWellWith(print: Print, count = 2) {
  const score = (p: Print) =>
    p.colour.filter((c) => print.colour.includes(c)).length * 2 +
    p.style.filter((s) => print.style.includes(s)).length +
    (p.artist !== print.artist ? 1 : 0)
  return prints
    .filter((p) => p.id !== print.id)
    .map((p) => ({ p, s: score(p) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, count)
    .map(({ p }) => p)
}

/**
 * Suggestions in the bag: prints that go with what's in it (empty bag: Issue 01 picks),
 * never one that's already in it.
 */
export function bagSuggestions(inBag: string[], count = 6) {
  const taken = new Set(inBag)
  const pool = inBag.length
    ? inBag.flatMap((id) => {
        const print = getPrint(id)
        return print ? goesWellWith(print, count) : []
      })
    : prints.filter((p) => p.issue01)
  const seen = new Set<string>()
  return pool
    .filter((p) => !taken.has(p.id) && !seen.has(p.id) && seen.add(p.id))
    .slice(0, count)
}

const mediumLabel: Record<Medium, string> = {
  graphic: "Graphic print",
  photography: "Photographic print",
  illustration: "Illustration",
  painting: "Painting, scanned for print",
}

export function mediumOf(print: Print) {
  return mediumLabel[print.medium]
}

const labelOf = (key: FacetKey, id: string) =>
  (facets[key] as readonly { id: string; label: string }[]).find(
    (o) => o.id === id
  )?.label ?? id

export function facetLabels(key: FacetKey, ids: readonly string[]) {
  return ids.map((id) => labelOf(key, id))
}

/** Stand-in for the AI-written product description generated at upload. */
export function describePrint(print: Print) {
  const colours = facetLabels("colour", print.colour)
    .map((c) => c.toLowerCase())
    .join(" and ")
  const styles = facetLabels("style", print.style)
    .map((s) => s.toLowerCase())
    .join(", ")
  const rooms = facetLabels("room", print.room)
    .map((r) => r.toLowerCase())
    .join(" or ")
  return `${mediumOf(print)} by ${print.artist}: ${styles}, in ${colours}. Made for a ${rooms}, and for anyone tired of the same posters everyone else has.`
}
