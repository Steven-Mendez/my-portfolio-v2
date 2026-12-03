# Design sources

Editable sources for drawings the site serves as images.

## `client-work/diagrams.py`

The architecture diagrams of the three client write-ups under NDA
(`benchmark-studio`, `vidlog`, `lesson-graph`), which
and the wireframes that stand in for screenshots as their covers. They
are drawn by a script, in the site's own palette and
Geist Mono. To change one, edit the script and run it from the repo
root; it rewrites `public/work/<slug>/architecture-<layout>-<lang>.svg`:

    python3 design/client-work/diagrams.py

The script still draws two sets the pages no longer use (the Vidlog
architecture and the Lesson Graph wireframe, both replaced by drawings
inside their pages): delete those files again after running it.

Update `wide` / `tall` in `src/data/writeups/bidali.ts` if a canvas size changes.

## Write-up pages: where things live and how to break the template

Each write-up is `src/data/writeups/<slug>.ts` (types in `types.ts`, the list
and helpers in `index.ts`; import from `@/data/writeups` as always). Page-owned
components live in `src/components/writeup/custom/<slug>/`.

Each write-up has its own route file per language, `src/pages/work/<slug>.astro`
and `src/pages/es/work/<slug>.astro`. It globs its own `custom/<slug>/` folder
and hands it to `WriteupLayout.astro`, so no registry is edited and a page ships
only its own components' CSS (Astro gives a route the CSS of everything it
imports; one `[slug].astro` made every page carry every page's styles). A new
write-up needs both files: copy two existing ones and change the slug. The build
fails if either is missing.

- **Custom block.** Create `custom/<slug>/<Name>.astro` and add
  `{ type: "custom", component: "<Name>", data: {...}, caption?, text?, span?, tone? }`
  to a chapter. The component gets `{ lang, slug, data, number }`; keep its
  bilingual strings in `data` (as `Localized`) or in the file itself. With a
  `caption` it becomes a numbered "Figure NN" plate; `text` is only what
  `readingMinutes` counts.
- **Custom opening.** Create `custom/<slug>/Opening.astro`. It replaces the
  copy and cover of the opening (the spec row stays under it) and gets
  `{ lang, slug, writeup, project, title, lead, label, note }`. It must render
  the page's only `<h1 id="writeup-title">`; `OpeningCopy.astro` does that
  with the shared kicker, title and lead. Without a cover the first figure is
  no longer borrowed.
- **Break the column.** Any block takes `span: "column" | "wide" | "bleed"`
  (42rem, 72rem, full screen) and `tone: "paper" | "ink" | "navy" | "cobalt"`;
  a diagram takes `span` only. A chapter takes `tone` (ink, navy or cobalt) for
  a full-width band. `mood: { accent, opening, body }` on the write-up sets the
  red of the marks, the opening's ground and whether the body is paper or ink.
- Styles in custom components must be scoped (`<style>`, no element-level
  `:global`). Use the role colours (`--title-color`, `--text-muted`,
  `--rule`) so a block reads on any tone, and the motion hooks in
  `src/scripts/motion.ts`; honour `prefers-reduced-motion`.
