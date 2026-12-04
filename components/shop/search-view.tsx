"use client"

import * as React from "react"
import { Loader2, Sparkles } from "lucide-react"

import { PrintCard } from "@/components/shop/print-card"
import { ButtonLink } from "@/components/button-link"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { routes } from "@/lib/routes"
import { describeSearch, examplePrompts, type SearchHit } from "@/lib/search"

const eyebrow =
  "font-mono text-[11px] tracking-wider text-muted-foreground uppercase"

/** Describe-it search: plain-language queries in Hungarian, English or German. */
function SearchView({ initialQuery }: { initialQuery: string }) {
  return <DescribeSearch initialQuery={initialQuery} />
}

// ── Describe it ──────────────────────────────────────────────────────────────

function DescribeSearch({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = React.useState(initialQuery)
  const [result, setResult] = React.useState<{
    query: string
    understood: string[]
    hits: SearchHit[]
  } | null>(() =>
    initialQuery
      ? { query: initialQuery, ...describeSearch(initialQuery) }
      : null
  )
  const [thinking, setThinking] = React.useState(false)

  function run(text: string) {
    const q = text.trim()
    if (!q) return
    setQuery(q)
    setThinking(true)
    window.history.replaceState(
      null,
      "",
      `${routes.search}?q=${encodeURIComponent(q)}`
    )
    // A short pause stands in for the embedding search + model call.
    window.setTimeout(() => {
      setResult({ query: q, ...describeSearch(q) })
      setThinking(false)
    }, 650)
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          run(query)
        }}
        className="rounded-3xl bg-muted p-3"
      >
        <label htmlFor="describe" className="sr-only">
          Describe the print you want
        </label>
        <Textarea
          id="describe"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              run(query)
            }
          }}
          placeholder="A moody, dark photograph with deep green tones for my bedroom…"
          className="min-h-24 resize-none border-0 bg-transparent text-lg shadow-none focus-visible:ring-0 md:text-xl"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1">
          <div className="flex flex-wrap gap-1.5">
            {examplePrompts.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => run(p)}
                className="rounded-full border bg-background px-3 py-1 text-xs hover:bg-background/60"
              >
                {p}
              </button>
            ))}
          </div>
          <Button
            type="submit"
            className="h-10 rounded-full px-5"
            disabled={thinking || !query.trim()}
          >
            {thinking ? <Loader2 className="animate-spin" /> : <Sparkles />}
            Find prints
          </Button>
        </div>
      </form>

      {thinking ? (
        <p className="mt-10 flex items-center gap-2 text-muted-foreground">
          <Loader2 className="size-4 animate-spin" /> Looking through the
          catalogue…
        </p>
      ) : result ? (
        <div className="mt-10">
          <div className="max-w-3xl">
            <p className={eyebrow}>What we understood</p>
            {result.understood.length ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {result.understood.map((u) => (
                  <span
                    key={u}
                    className="rounded-full bg-foreground px-3 py-1 text-sm text-background"
                  >
                    {u}
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-muted-foreground">
                Nothing specific yet. Try a colour, a mood or a room.
              </p>
            )}
            <p className="mt-6 text-lg">
              {result.hits.length
                ? `${result.hits.length} ${result.hits.length === 1 ? "print fits" : "prints fit"} “${result.query}”. Best matches first.`
                : `No prints match “${result.query}” yet. The catalogue grows with every issue.`}
            </p>
          </div>
          {result.hits.length ? (
            <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 md:grid-cols-3 lg:grid-cols-4">
              {result.hits.map((hit) => (
                <li key={hit.print.id}>
                  <PrintCard print={hit.print} framing="black" />
                  <p className="mt-2 px-1 text-center text-xs text-pretty text-muted-foreground">
                    <span className="text-foreground">Why it fits:</span>{" "}
                    {hit.reasons.join(", ")}.
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <ButtonLink
              variant="outline"
              className="mt-6 rounded-full"
              href={routes.shop}
            >
              Browse all prints
            </ButtonLink>
          )}
          <p className="mt-12 text-xs text-muted-foreground">
            Wireframe: keyword matching stands in for the AI search (embeddings
            + a language model) that ships later.
          </p>
        </div>
      ) : null}
    </div>
  )
}

export { SearchView }
