/**
 * WIREFRAME of "describe-it" search. The real version embeds the query and every artwork
 * (image + text) and lets a language model explain the matches (RAG). Here a small keyword
 * vocabulary in English, Hungarian and German stands in, so the flow can be tried end to end.
 */

import { prints, type Medium, type Print } from "@/lib/catalog"

type Concept = {
  key: "colour" | "style" | "room" | "medium"
  id: string
  phrase: string
  words: string[]
}

const concepts: Concept[] = [
  {
    key: "colour",
    id: "orange",
    phrase: "warm orange tones",
    words: [
      "orange",
      "warm",
      "sunset",
      "sunrise",
      "rust",
      "terracotta",
      "red",
      "narancs",
      "piros",
      "meleg",
      "rot",
      "warm",
    ],
  },
  {
    key: "colour",
    id: "yellow",
    phrase: "sunny yellows",
    words: [
      "yellow",
      "sunny",
      "golden",
      "summer",
      "sárga",
      "nyár",
      "gelb",
      "sommer",
    ],
  },
  {
    key: "colour",
    id: "green",
    phrase: "green tones",
    words: [
      "green",
      "forest",
      "plant",
      "nature",
      "olive",
      "zöld",
      "erdő",
      "grün",
      "wald",
    ],
  },
  {
    key: "colour",
    id: "blue",
    phrase: "blues",
    words: [
      "blue",
      "sea",
      "lake",
      "water",
      "cool",
      "calm",
      "kék",
      "tó",
      "víz",
      "blau",
      "see",
      "wasser",
    ],
  },
  {
    key: "colour",
    id: "purple",
    phrase: "purple",
    words: ["purple", "violet", "lilac", "lila", "violett"],
  },
  {
    key: "colour",
    id: "pink",
    phrase: "pinks",
    words: ["pink", "rose", "rózsaszín", "rosa"],
  },
  {
    key: "colour",
    id: "mono",
    phrase: "black and white",
    words: [
      "black",
      "white",
      "mono",
      "monochrome",
      "dark",
      "moody",
      "grey",
      "gray",
      "fekete",
      "fehér",
      "sötét",
      "schwarz",
      "weiß",
      "dunkel",
    ],
  },
  {
    key: "style",
    id: "minimal",
    phrase: "a minimal look",
    words: [
      "minimal",
      "minimalist",
      "clean",
      "simple",
      "quiet",
      "calm",
      "zen",
      "meditation",
      "yoga",
      "peaceful",
      "serene",
      "spiritual",
      "letisztult",
      "egyszerű",
      "jóga",
      "meditáció",
      "nyugodt",
      "schlicht",
      "ruhig",
      "meditation",
    ],
  },
  {
    key: "style",
    id: "bold",
    phrase: "bold graphics",
    words: [
      "bold",
      "graphic",
      "loud",
      "strong",
      "statement",
      "merész",
      "kräftig",
    ],
  },
  {
    key: "style",
    id: "typographic",
    phrase: "type and lettering",
    words: [
      "typographic",
      "type",
      "text",
      "letters",
      "lettering",
      "typo",
      "betű",
      "schrift",
    ],
  },
  {
    key: "style",
    id: "analogue",
    phrase: "analogue film photography",
    words: [
      "analogue",
      "analog",
      "film",
      "grain",
      "photo",
      "photograph",
      "photography",
      "fotó",
      "fénykép",
      "foto",
    ],
  },
  {
    key: "style",
    id: "abstract",
    phrase: "abstraction",
    words: ["abstract", "shapes", "absztrakt", "abstrakt"],
  },
  {
    key: "style",
    id: "retro",
    phrase: "a retro feel",
    words: [
      "retro",
      "vintage",
      "60s",
      "70s",
      "old",
      "nostalgic",
      "hippie",
      "hippy",
      "groovy",
      "psychedelic",
      "boho",
      "flower",
      "régi",
      "nosztalgia",
      "hippi",
      "virág",
    ],
  },
  {
    key: "room",
    id: "bedroom",
    phrase: "suits a bedroom",
    words: ["bedroom", "hálószoba", "hálószobába", "schlafzimmer"],
  },
  {
    key: "room",
    id: "living",
    phrase: "made for a living room",
    words: ["living", "lounge", "sofa", "nappali", "nappaliba", "wohnzimmer"],
  },
  {
    key: "room",
    id: "kitchen",
    phrase: "works in a kitchen",
    words: ["kitchen", "konyha", "konyhába", "küche"],
  },
  {
    key: "room",
    id: "office",
    phrase: "good for an office or desk",
    words: ["office", "desk", "study", "iroda", "büro"],
  },
  {
    key: "room",
    id: "hospitality",
    phrase: "right for a café or hotel",
    words: ["café", "cafe", "hotel", "restaurant", "bar", "airbnb", "kávézó"],
  },
  {
    key: "medium",
    id: "illustration",
    phrase: "an illustration",
    words: ["illustration", "drawing", "illusztráció", "rajz", "zeichnung"],
  },
  {
    key: "medium",
    id: "painting",
    phrase: "a painting",
    words: ["painting", "painted", "paint", "festmény", "gemälde"],
  },
]

export const examplePrompts = [
  "A calm, black and white photograph for my bedroom",
  "A bold print of a sun in warm orange",
  "Valami színes, hippi hangulatú a nappaliba",
  "Ruhiges Schwarz-Weiß-Foto fürs Büro",
]

export type SearchHit = { print: Print; score: number; reasons: string[] }

const normalise = (s: string) => s.toLowerCase().normalize("NFC")

export function describeSearch(query: string): {
  understood: string[]
  hits: SearchHit[]
} {
  const text = normalise(query)
  const tokens = new Set(text.split(/[^\p{L}\p{N}]+/u).filter(Boolean))
  const matched = concepts.filter((c) =>
    c.words.some((w) => tokens.has(w) || (w.includes(" ") && text.includes(w)))
  )

  const hits = prints
    .map((print) => {
      const reasons: string[] = []
      let score = 0
      for (const c of matched) {
        const has =
          c.key === "medium"
            ? print.medium === (c.id as Medium)
            : (print[c.key] as readonly string[]).includes(c.id)
        if (has) {
          score += c.key === "room" ? 1 : 2
          reasons.push(c.phrase)
        }
      }
      const words = [print.title, print.artist].map(normalise).join(" ")
      for (const t of tokens) {
        if (t.length > 3 && words.includes(t)) {
          score += 3
          reasons.push(`"${t}" is in the title`)
        }
      }
      return { print, score, reasons }
    })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score)

  const understood = matched.map((c) => c.phrase)
  return { understood, hits }
}

/**
 * As-you-type search for the header overlay: title and artist matches first, then
 * prints that fit the description. Empty query → the Issue 01 prints.
 */
export function quickSearch(query: string, limit = 8): Print[] {
  const q = normalise(query.trim())
  if (!q)
    return [
      ...prints.filter((p) => p.issue01),
      ...prints.filter((p) => !p.issue01),
    ].slice(0, limit)
  const direct = prints.filter((p) =>
    normalise(`${p.title} ${p.artist}`).includes(q)
  )
  const described = describeSearch(query).hits.map((h) => h.print)
  return [...new Set([...direct, ...described])].slice(0, limit)
}
