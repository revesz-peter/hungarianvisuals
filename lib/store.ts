"use client"

/**
 * WIREFRAME STATE. The bag, saved prints and orders live in this browser (localStorage)
 * so every flow can be clicked through before the real backend exists. Each piece maps
 * to a later Postgres table: bag → carts, saved → saved_prints, orders → orders (via
 * Stripe Checkout).
 */

import * as React from "react"

import { getPrint, shippingFor, unitPrice, type FramingId, type SizeId } from "@/lib/catalog"
import { discountFor } from "@/lib/offers"

export type BagItem = { key: string; printId: string; size: SizeId; framing: FramingId; qty: number }

export type OrderLine = BagItem & { unitPrice: number }

export type Order = {
  id: string
  createdAt: number
  email: string
  name: string
  address: { line1: string; city: string; postcode: string; country: string }
  delivery: "standard" | "express"
  lines: OrderLine[]
  subtotal: number
  /** Basket reward in euros (lib/offers.ts). Missing on orders placed before rewards existed. */
  discount?: number
  shipping: number
  total: number
}

type State = {
  bag: BagItem[]
  saved: string[]
  orders: Order[]
  newsletter: boolean
}

const KEY = "hv-wireframe-v1"
const initial: State = {
  bag: [],
  saved: [],
  orders: [],
  newsletter: true,
}

let state = initial
let loaded = false
const listeners = new Set<() => void>()

function load() {
  if (loaded || typeof window === "undefined") return
  loaded = true
  try {
    const raw = window.localStorage.getItem(KEY)
    if (raw) {
      // Older saves may carry the removed artist-dashboard state; drop it.
      const { studio: _dropped, ...saved } = JSON.parse(raw)
      void _dropped
      state = { ...initial, ...saved }
    }
  } catch {
    state = initial
  }
}

function emit() {
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  load()
  listeners.add(listener)
  // Keep tabs in sync: adding to the bag in one tab updates the others.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return
    loaded = false
    load()
    emit()
  }
  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function set(update: (s: State) => State) {
  load()
  state = update(state)
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage full or blocked: the change still applies for this visit.
  }
  emit()
}

/** Read a slice of the store. The server (and first client render) sees the empty initial state. */
export function useStore<T>(select: (s: State) => T): T {
  return React.useSyncExternalStore(
    subscribe,
    () => {
      load()
      return select(state)
    },
    () => select(initial)
  )
}

/** False during server render and hydration; use it to avoid flashing "not found" before the store loads. */
export function useHydrated() {
  return React.useSyncExternalStore(
    noop,
    () => true,
    () => false
  )
}
function noop() {
  return () => {}
}

// ── Bag ──────────────────────────────────────────────────────────────────────

export function addToBag(printId: string, size: SizeId, framing: FramingId, qty = 1) {
  const key = `${printId}:${size}:${framing}`
  set((s) => {
    const existing = s.bag.find((i) => i.key === key)
    const bag = existing
      ? s.bag.map((i) => (i.key === key ? { ...i, qty: Math.min(9, i.qty + qty) } : i))
      : [...s.bag, { key, printId, size, framing, qty }]
    return { ...s, bag }
  })
}

/** Change a line's size or framing. If that combination is already in the bag, the two merge. */
export function updateLine(key: string, size: SizeId, framing: FramingId) {
  set((s) => {
    const line = s.bag.find((i) => i.key === key)
    if (!line) return s
    const nextKey = `${line.printId}:${size}:${framing}`
    if (nextKey === key) return s
    const twin = s.bag.find((i) => i.key === nextKey)
    const bag = twin
      ? s.bag
          .filter((i) => i.key !== key)
          .map((i) => (i.key === nextKey ? { ...i, qty: Math.min(9, i.qty + line.qty) } : i))
      : s.bag.map((i) => (i.key === key ? { ...i, key: nextKey, size, framing } : i))
    return { ...s, bag }
  })
}

/** Move a line out of the bag and into saved prints. */
export function saveForLater(key: string) {
  set((s) => {
    const line = s.bag.find((i) => i.key === key)
    if (!line) return s
    return {
      ...s,
      bag: s.bag.filter((i) => i.key !== key),
      saved: s.saved.includes(line.printId) ? s.saved : [line.printId, ...s.saved],
    }
  })
}

export function setQty(key: string, qty: number) {
  set((s) => ({
    ...s,
    bag: qty <= 0 ? s.bag.filter((i) => i.key !== key) : s.bag.map((i) => (i.key === key ? { ...i, qty: Math.min(9, qty) } : i)),
  }))
}

export function removeFromBag(key: string) {
  setQty(key, 0)
}

export function priceLines(bag: BagItem[]): OrderLine[] {
  return bag.flatMap((item) => {
    const print = getPrint(item.printId)
    return print ? [{ ...item, unitPrice: unitPrice(print, item.size, item.framing) }] : []
  })
}

export function totals(lines: OrderLine[], delivery: Order["delivery"] = "standard") {
  const subtotal = lines.reduce((n, l) => n + l.unitPrice * l.qty, 0)
  const discount = discountFor(subtotal)
  const shipping = shippingFor(subtotal) + (delivery === "express" && subtotal > 0 ? 12 : 0)
  return {
    subtotal,
    discount,
    shipping,
    total: subtotal - discount + shipping,
    count: lines.reduce((n, l) => n + l.qty, 0),
  }
}

// ── Saved ────────────────────────────────────────────────────────────────────

/** Returns true when the print is now saved. */
export function toggleSaved(printId: string) {
  load()
  const saved = !state.saved.includes(printId)
  set((s) => ({ ...s, saved: saved ? [printId, ...s.saved] : s.saved.filter((id) => id !== printId) }))
  return saved
}

// ── Orders ───────────────────────────────────────────────────────────────────

export function placeOrder(details: Pick<Order, "email" | "name" | "address" | "delivery">) {
  load()
  const lines = priceLines(state.bag)
  const { subtotal, discount, shipping, total } = totals(lines, details.delivery)
  const order: Order = {
    ...details,
    id: `HV-${String(Date.now()).slice(-6)}`,
    createdAt: Date.now(),
    lines,
    subtotal,
    discount,
    shipping,
    total,
  }
  set((s) => ({ ...s, orders: [order, ...s.orders], bag: [] }))
  return order
}

export function setNewsletter(newsletter: boolean) {
  set((s) => ({ ...s, newsletter }))
}

// ── UI (not persisted) ───────────────────────────────────────────────────────

let bagOpen = false
const uiListeners = new Set<() => void>()

export function setBagOpen(open: boolean) {
  bagOpen = open
  uiListeners.forEach((l) => l())
}

export function useBagOpen() {
  return React.useSyncExternalStore(
    (l) => {
      uiListeners.add(l)
      return () => uiListeners.delete(l)
    },
    () => bagOpen,
    () => false
  )
}
