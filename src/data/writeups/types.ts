import type { ImageMetadata } from "astro"
import type { Localized } from "../localized"

/**
 * A diagram served as SVG with its font embedded: `src` is the base path in
 * `public/`, with four files next to it, `-wide-<lang>.svg` (from 40rem) and
 * `-tall-<lang>.svg` (phones). The script that draws them lives in `design/`.
 */
export interface DiagramBlock {
  type: "diagram"
  src: string
  wide: { width: number; height: number }
  tall: { width: number; height: number }
  /** "ink": drawn on the site's ink, not for paper; it is its own plate. */
  tone?: "ink"
  alt: Localized<string>
  caption: Localized<string>
}

/** Background of a band (a block or a whole chapter). "paper" is the default. */
export type Tone = "paper" | "ink" | "navy" | "cobalt"

/**
 * Optional on every block: how it sits against the reading column.
 *  - `span`: "column" (42rem, the default), "wide" (up to 72rem) or "bleed"
 *    (the full width of the screen; its content is centred at 72rem).
 *  - `tone`: a background for the block. On "ink", "navy" and "cobalt" the
 *    role colours flip to ice, as on the home page. A block with a `span` or
 *    a `tone` is never folded into a carousel.
 */
export interface BlockFrame {
  span?: "column" | "wide" | "bleed"
  tone?: Tone
}

/**
 * A component owned by the page: `src/components/writeup/custom/<slug>/<component>.astro`.
 * It receives `{ lang, slug, data, number }` (see `design/README.md`).
 */
export interface CustomBlock {
  type: "custom"
  /** File name without extension, in the page's own folder. */
  component: string
  /** Anything the component needs (data, strings as `Localized`). */
  data?: unknown
  /**
   * With a caption the block is a numbered figure, set with the same
   * "Figure NN" caption as the plates; without, it is bare.
   */
  caption?: Localized<string>
  /** The words the component shows, so `readingMinutes` counts them. */
  text?: Localized<string | readonly string[]>
}

export type Block =
  | (FramedBlock & BlockFrame)
  // A diagram's own `tone` says what it was drawn on; it takes a `span` only.
  | (DiagramBlock & Pick<BlockFrame, "span">)

type FramedBlock =
  | { type: "p"; text: Localized<string> }
  | { type: "list"; items: Localized<readonly string[]> }
  | {
      type: "figure"
      image: ImageMetadata
      alt: Localized<string>
      caption: Localized<string>
    }
  | {
      type: "clip"
      /** Public path without extension: `<src>.webm`, `<src>.mp4`, `<src>.webp`. */
      src: string
      width: number
      height: number
      alt: Localized<string>
      caption: Localized<string>
    }
  | {
      type: "sheet"
      rows: readonly { name: string; why: Localized<string> }[]
    }
  | CustomBlock

export interface Chapter {
  heading: Localized<string>
  blocks: readonly Block[]
  /** The whole chapter, heading included, as a full-width band of this tone. */
  tone?: Exclude<Tone, "paper">
}

/** A page's mood: all optional; the defaults are the shared look. */
export interface Mood {
  /** Accent for small marks (`--accent` on the page; the album's red by default). */
  accent?: string
  /** Background of the opening: "ink" (default), "navy" or "cobalt". */
  opening?: Exclude<Tone, "paper">
  /** Background of the body: "paper" (default) or "ink". */
  body?: "paper" | "ink"
}

export interface Writeup {
  /** Matches `Project.slug` in `projects.ts`. */
  slug: string
  /** One paragraph under the project's name. */
  lead: Localized<string>
  /** `<title>` of the page, before the author's name: the project and what it is. */
  pageTitle: Localized<string>
  /** Meta description of the page. */
  description: Localized<string>
  /**
   * The opening's cover: one screen of the project, or, with `youtube`,
   * the poster of that video, played in place (`duration` as "m:ss").
   * Without one, the first figure.
   */
  cover?: {
    image: ImageMetadata
    alt: Localized<string>
    youtube?: string
    duration?: string
  }
  /** What Steven did on it, for the spec row. */
  role: Localized<string>
  /** ISO date ("YYYY-MM-DD") the page first went live; `datePublished` in its JSON-LD. */
  published: string
  /** "YYYY-MM" of the last revision of the text. */
  updated: string
  /** Accent, opening and body backgrounds; see `Mood`. */
  mood?: Mood
  chapters: readonly Chapter[]
}
