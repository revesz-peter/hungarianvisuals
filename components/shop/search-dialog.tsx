"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Search } from "lucide-react"

import { FramedArtwork } from "@/components/shop/artwork"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { routes } from "@/lib/routes"
import { quickSearch } from "@/lib/search"

/**
 * The header search: an overlay with live results, like drool-art.com. Typing a title, an
 * artist or a description ("moody green photo for the bedroom") all work; Enter opens the
 * full describe-it search. ⌘K / Ctrl+K opens it from anywhere.
 */
function SearchDialog({ className }: { className?: string }) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const results = quickSearch(query)

  React.useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const close = () => setOpen(false)
  const describeHref = query.trim()
    ? `${routes.search}?q=${encodeURIComponent(query.trim())}`
    : routes.search

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className={className}
        aria-label="Search"
        onClick={() => setOpen(true)}
      >
        <Search className="size-5" />
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          className="top-[8vh] translate-y-0 gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-4xl"
        >
          <DialogTitle className="sr-only">Search prints</DialogTitle>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              close()
              router.push(describeHref)
            }}
            className="flex items-center gap-3 border-b px-5"
          >
            <Search className="size-5 shrink-0 text-muted-foreground" />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search prints and artists, or describe what you want…"
              aria-label="Search"
              className="h-16 flex-1 bg-transparent text-lg outline-none placeholder:text-muted-foreground"
            />
            <kbd className="hidden rounded border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">
              esc
            </kbd>
          </form>

          <div className="max-h-[60vh] overflow-y-auto p-5">
            <p className="mb-3 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              {query.trim()
                ? `${results.length ? results.length : "No"} ${results.length === 1 ? "match" : "matches"}`
                : "Issue 01"}
            </p>
            {results.length ? (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {results.map((print) => (
                  <li key={print.id}>
                    <Link
                      href={routes.product(print.id)}
                      onClick={close}
                      className="group block"
                    >
                      <span className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-muted p-[16%]">
                        <FramedArtwork
                          print={print}
                          framing="black"
                          className="w-full transition-transform group-hover:-translate-y-1"
                        />
                      </span>
                      <span className="mt-2 block truncate text-center text-sm font-medium">
                        {print.title}
                      </span>
                      <span className="block text-center text-xs text-muted-foreground">
                        by {print.artist}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-8 text-center text-muted-foreground">
                Nothing yet. Try a colour, a mood or a room.
              </p>
            )}
          </div>

          <div className="flex justify-end border-t bg-muted/50 px-5 py-3 text-sm">
            <Link
              href={routes.shop}
              onClick={close}
              className="flex items-center gap-1.5 hover:underline"
            >
              All prints <ArrowRight className="size-4" />
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

export { SearchDialog }
