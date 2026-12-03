/**
 * The page's one behaviour for graphs: point at (hover) or focus a step and
 * everything that comes after it lights up. The graph is read from the
 * markup (every drawing of a step reacts to the pointer; the ones with a
 * tabindex also to focus and keys), so the server draws the final state and this only adds the light:
 *
 *   [data-graph]      root of one graph (it may hold several drawings of it)
 *   [data-id][data-to="b c"]  a step and the steps it leads to
 *   [data-edge][data-from]    an arrow; lit when its start is lit
 *
 * Lit steps and arrows get `data-hot`; the root gets `data-lit` while
 * something is lit, so the styles can quiet the rest. Enter or Space pins a
 * step (aria-pressed); Escape lets go. Without JS nothing is hidden or lit.
 */
export function wireGraphs(): void {
  document
    .querySelectorAll<HTMLElement>("[data-graph]:not([data-wired])")
    .forEach((root) => {
      root.dataset.wired = ""
      const to = new Map<string, string[]>()
      root.querySelectorAll<HTMLElement>("[data-id][data-to]").forEach((el) => {
        to.set(el.dataset.id!, (el.dataset.to ?? "").split(" ").filter(Boolean))
      })
      const after = (id: string) => {
        const seen = new Set([id])
        const todo = [id]
        while (todo.length) {
          for (const next of to.get(todo.pop()!) ?? [])
            if (!seen.has(next)) {
              seen.add(next)
              todo.push(next)
            }
        }
        return seen
      }
      const nodes = Array.from(
        root.querySelectorAll<HTMLElement>("[data-id][data-to]")
      )
      let pinned: string | undefined
      let hovered: string | undefined
      const paint = () => {
        const id = hovered ?? pinned
        const set = id ? after(id) : new Set<string>()
        root.toggleAttribute("data-lit", !!id)
        root.querySelectorAll<HTMLElement>("[data-id]").forEach((el) => {
          const on = set.has(el.dataset.id!)
          el.toggleAttribute("data-hot", on)
          el.toggleAttribute("data-self", on && el.dataset.id === id)
        })
        root.querySelectorAll<HTMLElement>("[data-edge]").forEach((el) => {
          el.toggleAttribute("data-hot", set.has(el.dataset.from!))
        })
        nodes.forEach((el) => {
          if (el.hasAttribute("aria-pressed"))
            el.setAttribute("aria-pressed", String(el.dataset.id === pinned))
        })
      }
      nodes.forEach((el) => {
        const id = el.dataset.id!
        el.addEventListener("pointerenter", () => {
          hovered = id
          paint()
        })
        el.addEventListener("pointerleave", () => {
          hovered = undefined
          paint()
        })
        el.addEventListener("focus", () => {
          hovered = id
          paint()
        })
        el.addEventListener("blur", () => {
          hovered = undefined
          paint()
        })
        el.addEventListener("click", () => {
          pinned = pinned === id ? undefined : id
          paint()
        })
        el.addEventListener("keydown", (e) => {
          const key = (e as KeyboardEvent).key
          if (key === "Enter" || key === " ") {
            e.preventDefault()
            pinned = pinned === id ? undefined : id
            paint()
          } else if (key === "Escape") {
            pinned = undefined
            paint()
          }
        })
      })
      paint()
    })
}
