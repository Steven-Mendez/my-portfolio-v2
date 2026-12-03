/**
 * The brand mark of a technology, found by the name it is written with in
 * the site's data ("FastAPI", "AWS S3", "Tailwind CSS 4"). Marks come from
 * `simple-icons` and, for the brands it no longer ships, `brand-marks.ts`.
 * A name with no mark (a small library, a private service) returns
 * `undefined` and is shown as text.
 */
import * as simpleIcons from "simple-icons"
import { brandMarks } from "./brand-marks"

interface Mark {
  path: string
}

const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9+#]/g, "")

const byTitle = new Map<string, Mark>()
for (const icon of Object.values(
  simpleIcons as unknown as Record<string, { title: string; path: string }>
))
  if (icon?.title && icon.path) byTitle.set(key(icon.title), icon)

/** Names as the data writes them, when they differ from the mark's title. */
const aliases: Record<string, Mark | string> = {
  aws: brandMarks.brandAws!,
  awss3: brandMarks.brandAws!,
  awsecsfargate: brandMarks.brandAws!,
  sqs: brandMarks.brandAws!,
  "c#": brandMarks.brandCsharp!,
  openai: brandMarks.brandOpenai!,
  livekitagents: "livekit",
  reactflow: "react",
  neon: "neon",
  googlecloud: "googlecloud",
  postgis: "postgresql",
  sveltekit: "svelte",
  mcp: "modelcontextprotocol",
  swiftui: "swift",
  swiftdata: "swift",
}

export function techIcon(name: string): Mark | undefined {
  // "Astro 7", "Tailwind CSS 4": the version is not part of the brand.
  const k = key(name.replace(/\s+\d+(\.\d+)*$/, ""))
  const alias = aliases[k]
  if (alias && typeof alias !== "string") return alias
  return byTitle.get(typeof alias === "string" ? alias : k)
}
