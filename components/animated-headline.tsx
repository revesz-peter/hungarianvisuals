"use client"

import * as React from "react"

import { PLAYFUL_COLORS, seededRandom as rand } from "@/lib/colors"

import styles from "./animated-headline.module.css"

const MAGIC_SHARE = 0.4

type Phase = "pending" | "play" | "idle" | "hop"

const PLAY_BASE_MS = 120
const PLAY_STAGGER_MS = 16
const PLAY_DURATION_MS = 1100
const HOP_TOTAL_MS = 650
// Scrolling further than this arms the hop; reaching the top again fires it.
const ARM_SCROLL_PX = 80

function AnimatedHeadline({
  lines,
  as: Tag = "h1",
  trigger = "load",
  hopOnTop = false,
  seed = 0,
  className,
}: {
  /** Each entry renders on its own line. */
  lines: string[]
  as?: "h1" | "h2"
  /** "load": play on first paint. "view": play once when scrolled into view. */
  trigger?: "load" | "view"
  /** Bounce the letters when the user scrolls away and back to the top. */
  hopOnTop?: boolean
  /** Changes which letters get coloured. */
  seed?: number
  className?: string
}) {
  const ref = React.useRef<HTMLHeadingElement>(null)
  const [phase, setPhase] = React.useState<Phase>(trigger === "load" ? "play" : "pending")
  const letterCount = lines.join("").replace(/\s/g, "").length

  // play -> idle once every letter has landed
  React.useEffect(() => {
    if (phase !== "play") return
    const ms = PLAY_BASE_MS + letterCount * PLAY_STAGGER_MS + PLAY_DURATION_MS
    const t = window.setTimeout(() => setPhase("idle"), ms)
    return () => window.clearTimeout(t)
  }, [phase, letterCount])

  // hop -> idle
  React.useEffect(() => {
    if (phase !== "hop") return
    const t = window.setTimeout(() => setPhase("idle"), HOP_TOTAL_MS)
    return () => window.clearTimeout(t)
  }, [phase])

  // pending -> play when scrolled into view
  React.useEffect(() => {
    if (trigger !== "view" || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase((p) => (p === "pending" ? "play" : p))
          observer.disconnect()
        }
      },
      { threshold: 0.6 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [trigger])

  React.useEffect(() => {
    if (!hopOnTop) return
    let armed = window.scrollY > ARM_SCROLL_PX
    function onScroll() {
      const y = window.scrollY
      if (y > ARM_SCROLL_PX) {
        armed = true
      } else if (y <= 0 && armed) {
        armed = false
        setPhase((p) => (p === "idle" ? "hop" : p))
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [hopOnTop])

  let i = 0

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{lines.join(" ")}</span>
      <span aria-hidden="true" className={styles[phase]}>
        {lines.map((line, li) => (
          <span key={li} className="block">
            {line.split(" ").map((word, wi, words) => (
              <React.Fragment key={wi}>
                <span className={styles.word}>
                  {Array.from(word).map((char) => {
                    const n = i++
                    const s = n + seed * 1000
                    return (
                      <span
                        key={n}
                        className={styles.letter}
                        data-magic={rand(s + 7) < MAGIC_SHARE ? "" : undefined}
                        style={
                          {
                            "--i": n,
                            "--mass": (0.55 + rand(s) * 0.6).toFixed(3),
                            "--hop-delay": `${Math.round(rand(s + 101) * 70)}ms`,
                            "--magic": PLAYFUL_COLORS[Math.floor(rand(s + 13) * PLAYFUL_COLORS.length)],
                          } as React.CSSProperties
                        }
                      >
                        {char}
                      </span>
                    )
                  })}
                </span>
                {wi < words.length - 1 ? " " : null}
              </React.Fragment>
            ))}
          </span>
        ))}
      </span>
    </Tag>
  )
}

export { AnimatedHeadline }
