"use client"

import * as React from "react"
import Link from "next/link"
import { SlidersHorizontal, X } from "lucide-react"

import { PrintCard } from "@/components/shop/print-card"
import { FilterPanel } from "@/components/shop/filter-panel"
import { FramingPicker } from "@/components/shop/framing-picker"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import {
  activeFilterCount,
  applyFilters,
  categories,
  emptyFilters,
  facets,
  prints,
  type FacetKey,
  type Filters,
  type FramingId,
} from "@/lib/catalog"
import { routes } from "@/lib/routes"
import { cn } from "@/lib/utils"

/** Category tabs, framing picker, filter sidebar (sheet on mobile) and the print grid. */
function CatalogView({ initialFilters }: { initialFilters: Filters }) {
  const [filters, setFilters] = React.useState<Filters>(initialFilters)
  const [framing, setFraming] = React.useState<FramingId>("black")
  const [showFilters, setShowFilters] = React.useState(true)
  const [sheetOpen, setSheetOpen] = React.useState(false)

  const results = React.useMemo(() => applyFilters(prints, filters), [filters])

  // Keep the address bar in step with the filters, so a filtered view survives a reload and
  // can be shared. replaceState (not router.replace) so the page doesn't re-render and remount.
  React.useEffect(() => {
    const params = new URLSearchParams()
    for (const key of Object.keys(facets) as FacetKey[]) {
      if (filters[key].length) params.set(key, filters[key].join(","))
    }
    if (filters.sort !== "featured") params.set("sort", filters.sort)
    const query = params.toString()
    const next = `${window.location.pathname}${query ? `?${query}` : ""}`
    if (next !== window.location.pathname + window.location.search) {
      window.history.replaceState(null, "", next)
    }
  }, [filters])
  const activeCount = activeFilterCount(filters)

  // Counts per option within the current category, ignoring other facet choices.
  const counts = React.useMemo(() => {
    const base = applyFilters(prints, {
      ...emptyFilters,
      category: filters.category,
    })
    return Object.fromEntries(
      (Object.keys(facets) as FacetKey[]).map((key) => [
        key,
        Object.fromEntries(
          facets[key].map((option) => [
            option.id,
            base.filter((p) =>
              key === "edition"
                ? (p.limited ? "limited" : "open") === option.id
                : (p[key] as string[]).includes(option.id)
            ).length,
          ])
        ),
      ])
    ) as Record<FacetKey, Record<string, number>>
  }, [filters.category])

  function toggle(key: FacetKey, value: string) {
    setFilters((f) => ({
      ...f,
      [key]: f[key].includes(value)
        ? f[key].filter((v) => v !== value)
        : [...f[key], value],
    }))
  }

  function clearFacets() {
    setFilters((f) => ({ ...emptyFilters, category: f.category, sort: f.sort }))
  }

  const chips = (Object.keys(facets) as FacetKey[]).flatMap((key) =>
    filters[key].map((value) => ({
      key,
      value,
      label: facets[key].find((o) => o.id === value)?.label ?? value,
    }))
  )

  const panel = (prefix: string) => (
    <FilterPanel
      idPrefix={prefix}
      filters={filters}
      counts={counts}
      onSort={(sort) => setFilters((f) => ({ ...f, sort }))}
      onToggle={toggle}
    />
  )

  return (
    <div>
      {/* Toolbar: categories left, framing right */}
      <div className="flex flex-col gap-4 border-b pb-4 lg:flex-row lg:items-end lg:justify-between">
        <nav
          aria-label="Categories"
          className="-mx-4 [scrollbar-width:none] overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
        >
          <ul className="flex min-w-max gap-1">
            {categories.map((category) => {
              const active = filters.category === category.id
              return (
                <li key={category.id}>
                  <Link
                    href={routes.collection(category.id)}
                    scroll={false}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2 text-[15px] transition-colors",
                      active
                        ? "bg-foreground text-background"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {category.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
            Framing
          </span>
          <FramingPicker value={framing} onChange={setFraming} />
        </div>
      </div>

      {/* Results bar */}
      <div className="flex flex-wrap items-center gap-3 py-4">
        <div className="hidden items-center gap-3 lg:flex">
          <span className="text-[15px] font-medium">Filter & sort</span>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <Switch checked={showFilters} onCheckedChange={setShowFilters} />
            {showFilters ? "Shown" : "Hidden"}
          </label>
        </div>

        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                className="h-9 rounded-full px-4 lg:hidden"
              >
                <SlidersHorizontal className="size-4" />
                Filter & sort
                {activeCount ? (
                  <span className="rounded-full bg-foreground px-1.5 py-0.5 font-mono text-[10px] leading-none text-background">
                    {activeCount}
                  </span>
                ) : null}
              </Button>
            }
          />
          <SheetContent side="left" className="w-[88%] gap-0 sm:max-w-sm">
            <SheetHeader className="border-b">
              <SheetTitle className="font-heading text-3xl font-normal">
                Filter & sort
              </SheetTitle>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto p-4">{panel("sheet")}</div>
            <SheetFooter className="border-t">
              <Button
                className="h-11 rounded-full"
                onClick={() => setSheetOpen(false)}
              >
                Show {results.length}{" "}
                {results.length === 1 ? "print" : "prints"}
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>

        <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {results.length} {results.length === 1 ? "print" : "prints"}
        </span>

        {chips.length ? (
          <div className="flex flex-wrap items-center gap-2">
            {chips.map((chip) => (
              <button
                key={`${chip.key}-${chip.value}`}
                type="button"
                onClick={() => toggle(chip.key, chip.value)}
                className="flex items-center gap-1 rounded-full border px-3 py-1 text-xs hover:bg-muted"
              >
                {chip.label}
                <X className="size-3" aria-label="Remove" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearFacets}
              className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Clear all
            </button>
          </div>
        ) : null}
      </div>

      <div
        className={cn(
          "grid gap-10",
          showFilters &&
            "lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16.5rem_minmax(0,1fr)]"
        )}
      >
        {showFilters ? (
          <aside aria-label="Filters" className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100svh-7rem)] overflow-y-auto pr-2 pb-6">
              {panel("sidebar")}
            </div>
          </aside>
        ) : null}

        {results.length ? (
          <ul
            className={cn(
              "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 md:grid-cols-3",
              showFilters ? "xl:grid-cols-3 2xl:grid-cols-4" : "lg:grid-cols-4"
            )}
          >
            {results.map((print) => (
              <li key={print.id}>
                <PrintCard print={print} framing={framing} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl bg-muted px-6 py-20 text-center">
            <p className="font-heading text-3xl">Nothing here yet.</p>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              No prints match these filters. Try removing one, or look at
              everything.
            </p>
            <Button
              variant="outline"
              className="mt-6 rounded-full"
              onClick={clearFacets}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

export { CatalogView }
