// The only colour on the site: used for playful moments (headline letters, footer tiles).
export const PLAYFUL_COLORS = [
  "oklch(0.72 0.19 45)", // orange
  "oklch(0.85 0.17 92)", // yellow
  "oklch(0.72 0.18 150)", // green
  "oklch(0.64 0.19 255)", // blue
  "oklch(0.6 0.22 300)", // purple
  "oklch(0.7 0.2 355)", // pink
]

// Deterministic 0..1 pseudo-random so server and client render identical output.
export function seededRandom(seed: number) {
  let x = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296
}
