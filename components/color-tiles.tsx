"use client"

import * as React from "react"

import { PLAYFUL_COLORS } from "@/lib/colors"
import { cn } from "@/lib/utils"

const TILE_PX = 18
const GAP_PX = 3
const FADE_MS = 1600
const TWINKLE_EVERY_MS = 350

function pick<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)]
}

/**
 * A field of grey tiles. Tiles under the cursor (and a few neighbours) light up
 * in a random colour and fade back to grey; when nobody is moving, random tiles
 * twinkle on their own.
 */
function ColorTiles({ className }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null)
  // Colour layer per tile; fading its opacity runs on the compositor (no main-thread jank).
  const tiles = React.useRef<(HTMLSpanElement | null)[]>([])
  const running = React.useRef<(Animation | undefined)[]>([])
  const reducedMotion = React.useRef(false)
  const last = React.useRef<{ col: number; row: number } | null>(null)
  const lastMove = React.useRef(0)
  const [grid, setGrid] = React.useState({ cols: 0, rows: 0 })

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setGrid({
        cols: Math.max(1, Math.floor((width + GAP_PX) / (TILE_PX + GAP_PX))),
        rows: Math.max(1, Math.floor((height + GAP_PX) / (TILE_PX + GAP_PX))),
      })
    })
    observer.observe(el)
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    return () => observer.disconnect()
  }, [])

  const light = React.useCallback(
    (col: number, row: number, color = pick(PLAYFUL_COLORS)) => {
      if (col < 0 || row < 0 || col >= grid.cols || row >= grid.rows) return
      const i = row * grid.cols + col
      const layer = tiles.current[i]
      if (!layer) return
      running.current[i]?.cancel()
      layer.style.backgroundColor = color
      running.current[i] = layer.animate(
        { opacity: [1, 1, 0] },
        { duration: FADE_MS, easing: "cubic-bezier(0.2, 0, 0.2, 1)" }
      )
    },
    [grid]
  )

  // Idle twinkle, skipped for reduced motion.
  React.useEffect(() => {
    if (!grid.cols || reducedMotion.current) return
    const t = window.setInterval(() => {
      if (document.hidden || performance.now() - lastMove.current < 2000) return
      light(Math.floor(Math.random() * grid.cols), Math.floor(Math.random() * grid.rows))
    }, TWINKLE_EVERY_MS)
    return () => window.clearInterval(t)
  }, [grid, light])

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!grid.cols || reducedMotion.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const col = Math.floor(((event.clientX - rect.left) / rect.width) * grid.cols)
    const row = Math.floor(((event.clientY - rect.top) / rect.height) * grid.rows)
    lastMove.current = performance.now()

    // Fill in tiles skipped by fast movement so the trail stays continuous.
    const from = last.current ?? { col, row }
    const steps = Math.max(Math.abs(col - from.col), Math.abs(row - from.row), 1)
    if (from.col === col && from.row === row && last.current) return
    for (let s = 1; s <= steps; s++) {
      const c = Math.round(from.col + ((col - from.col) * s) / steps)
      const r = Math.round(from.row + ((row - from.row) * s) / steps)
      light(c, r)
      if (Math.random() < 0.5) light(c + pick([-1, 1]), r + pick([-1, 0, 1]))
    }
    last.current = { col, row }
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={() => (last.current = null)}
      className={cn("relative overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="grid h-full"
        style={{
          gridTemplateColumns: `repeat(${grid.cols}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${grid.rows}, minmax(0, 1fr))`,
          gap: GAP_PX,
        }}
      >
        {Array.from({ length: grid.cols * grid.rows }, (_, i) => (
          <div key={`${grid.cols}-${i}`} className="relative overflow-hidden rounded-[3px] bg-muted">
            <span
              ref={(el) => {
                tiles.current[i] = el
              }}
              className="absolute inset-0 opacity-0"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export { ColorTiles }
