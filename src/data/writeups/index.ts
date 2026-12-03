/**
 * The write-ups: one long-form page per selected project, at
 * `/work/<slug>/` and `/es/work/<slug>/`. A write-up is the booklet's inner
 * pages for a track of the Work list: an opening (title, lead, spec row) and
 * numbered chapters of blocks. The project's title, year, stack and links
 * come from `projects.ts` through the shared `slug`; nothing is repeated
 * here. Both languages sit side by side in every string, so a paragraph can
 * never go missing in one of them.
 *
 * Each write-up lives in its own file, `./<slug>.ts`, and this index lists
 * them in the order of the Work list. The types are in `./types.ts`.
 *
 * Blocks: `p` (a paragraph; `**bold**` is allowed), `list` (ticked facts),
 * `figure` (a screenshot with its caption), `clip` (a short silent loop
 * recorded from the app, served from `public/` as WebM and MP4 with a
 * poster), `diagram` (an architecture diagram drawn in Excalidraw, served
 * as SVG in a wide and a phone layout; figures, clips and diagrams
 * share one numbering per page in reading order), `sheet` (ruled rows
 * of name → why, the stack as a spec sheet) and `custom` (a component the
 * page owns). The first `p` of a chapter is set as its lead.
 */
import type { ImageMetadata } from "astro"
import type { Lang } from "@/i18n/ui"
import type { Localized } from "../localized"
import { benchmarkStudio } from "./benchmark-studio"
import { bidali } from "./bidali"
import { dupely } from "./dupely"
import { interviewAgent } from "./interview-agent"
import { keepwell } from "./keepwell"
import { lessonGraph } from "./lesson-graph"
import { portfolio } from "./portfolio"
import { sushiMatsuri } from "./sushi-matsuri"
import type { DiagramBlock, Writeup } from "./types"
import { vidlog } from "./vidlog"

export type {
  Block,
  BlockFrame,
  Chapter,
  CustomBlock,
  DiagramBlock,
  Mood,
  Tone,
  Writeup,
} from "./types"

export const writeups: readonly Writeup[] = [
  keepwell,
  bidali,
  dupely,
  interviewAgent,
  sushiMatsuri,
  benchmarkStudio,
  portfolio,
  vidlog,
  lessonGraph,
]

export function getWriteup(slug: string): Writeup | undefined {
  return writeups.find((w) => w.slug === slug)
}

/**
 * The picture that stands for a write-up outside its page (the Work list):
 * its cover, else its first screenshot, else its first diagram.
 */
export function writeupCover(
  writeup: Writeup
):
  | { kind: "image"; image: ImageMetadata; alt: Localized<string> }
  | { kind: "diagram"; diagram: DiagramBlock }
  | undefined {
  if (writeup.cover)
    return { kind: "image", image: writeup.cover.image, alt: writeup.cover.alt }
  const blocks = writeup.chapters.flatMap((chapter) => chapter.blocks)
  const figure = blocks.find((block) => block.type === "figure")
  if (figure) return { kind: "image", image: figure.image, alt: figure.alt }
  const diagram = blocks.find((block) => block.type === "diagram")
  return diagram && { kind: "diagram", diagram }
}

/** Path of a write-up relative to the locale root: `work/<slug>/`. */
export function writeupPath(slug: string): string {
  return `work/${slug}/`
}

/** Reading time in minutes, from the words of the page in `lang`. */
export function readingMinutes(writeup: Writeup, lang: Lang): number {
  const texts: string[] = [writeup.lead[lang]]
  for (const chapter of writeup.chapters) {
    texts.push(chapter.heading[lang])
    for (const block of chapter.blocks) {
      if (block.type === "p") texts.push(block.text[lang])
      else if (block.type === "list") texts.push(...block.items[lang])
      else if (block.type === "figure" || block.type === "clip")
        texts.push(block.caption[lang])
      else if (block.type === "diagram") texts.push(block.caption[lang])
      else if (block.type === "custom") {
        if (block.caption) texts.push(block.caption[lang])
        const shown = block.text?.[lang]
        if (shown) texts.push(...(typeof shown === "string" ? [shown] : shown))
      } else for (const row of block.rows) texts.push(row.name, row.why[lang])
    }
  }
  const words = texts.join(" ").split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}
