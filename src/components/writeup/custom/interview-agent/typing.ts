/**
 * Typed-in lines for the interview-agent page. The markup always holds the
 * full text (no JavaScript, reduced motion, print: everything is there). With
 * motion allowed, `typeLog` swaps each `[data-typed]` element for a typed part
 * and a hidden rest, so the layout never jumps, and reveals the rows in order
 * as they come into view. The full text stays in a visually hidden copy for
 * screen readers.
 */

interface Typed {
  el: HTMLElement
  full: string
  typed: HTMLElement
  rest: HTMLElement
}

interface Options {
  /** The element that scrolls the rows (the session player); the window if none. */
  scroller?: HTMLElement | null
  /** Start as soon as the log is on screen, without waiting for each row. */
  sequence?: boolean
  /** Delay before the first row, ms. */
  delay?: number
}

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))

export function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

/** Prepares a log: returns a `replay` function, or undefined when motion is off. */
export function typeLog(root: HTMLElement, options: Options = {}) {
  if (reducedMotion()) return undefined

  const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-row]"))
  const parts = new Map<HTMLElement, Typed[]>()
  for (const row of rows) {
    const list: Typed[] = []
    for (const el of row.querySelectorAll<HTMLElement>("[data-typed]")) {
      const full = el.textContent ?? ""
      el.textContent = ""
      const sr = document.createElement("span")
      sr.className = "ia-sr"
      sr.textContent = full
      const typed = document.createElement("span")
      typed.className = "ia-t"
      typed.setAttribute("aria-hidden", "true")
      const rest = document.createElement("span")
      rest.className = "ia-r"
      rest.setAttribute("aria-hidden", "true")
      rest.textContent = full
      el.append(sr, typed, rest)
      list.push({ el, full, typed, rest })
    }
    parts.set(row, list)
    row.dataset.state = "wait"
  }

  let run = 0
  const queued = new Set<HTMLElement>()
  let queue: HTMLElement[] = []
  let busy = false

  async function typeOne(item: Typed, id: number) {
    item.el.dataset.active = ""
    const chars = Array.from(item.full)
    // Long lines type faster, so no line takes much more than two seconds.
    const step = Math.max(1, Math.ceil(chars.length / 130))
    for (let i = 0; i < chars.length; i += step) {
      if (id !== run) return
      item.typed.textContent = chars.slice(0, i + step).join("")
      item.rest.textContent = chars.slice(i + step).join("")
      await sleep(16)
    }
    delete item.el.dataset.active
  }

  async function drain() {
    if (busy) return
    busy = true
    const id = run
    while (queue.length && id === run) {
      const row = queue.shift()!
      row.dataset.state = "typing"
      await sleep(180)
      for (const item of parts.get(row) ?? []) {
        if (id !== run) break
        await typeOne(item, id)
      }
      if (id === run) {
        row.dataset.state = "done"
        await sleep(260)
      }
    }
    // A replay resets `busy` itself; a stale loop must not clear it again.
    if (id === run) busy = false
  }

  function enqueue(row: HTMLElement) {
    if (queued.has(row)) return
    queued.add(row)
    queue.push(row)
    void drain()
  }

  let rowObserver: IntersectionObserver | undefined
  function watchRows() {
    rowObserver?.disconnect()
    if (options.sequence) {
      // The whole log plays in order, whatever is on screen.
      for (const row of rows) enqueue(row)
      return
    }
    rowObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            enqueue(entry.target as HTMLElement)
            rowObserver?.unobserve(entry.target)
          }
      },
      { root: options.scroller ?? null, threshold: 0.5 }
    )
    for (const row of rows) rowObserver.observe(row)
  }

  // The log starts when it is on screen.
  const start = new IntersectionObserver(
    (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return
      start.disconnect()
      void sleep(options.delay ?? 0).then(watchRows)
    },
    { threshold: 0.25 }
  )
  start.observe(root)

  return function replay() {
    run += 1
    queue = []
    queued.clear()
    busy = false
    for (const row of rows) {
      row.dataset.state = "wait"
      for (const item of parts.get(row) ?? []) {
        delete item.el.dataset.active
        item.typed.textContent = ""
        item.rest.textContent = item.full
      }
    }
    if (options.scroller) options.scroller.scrollTop = 0
    void sleep(120).then(watchRows)
  }
}
