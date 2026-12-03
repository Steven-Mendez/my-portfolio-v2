/**
 * Draws the tile picture of the Lesson Graph write-up (`cover.png`, 4:3):
 * a graph of steps drawn as bars, one path lit in ice, one red rhombus on the
 * selected step. No text and no product screen: it is a drawing, built with
 * the site's palette. The Work list crops it to 4:3 and puts its words over
 * the lower half, so the graph sits in the upper two thirds.
 *
 * Run from the repo root:  node design/lesson-graph/cover.mjs
 */
import { createRequire } from "node:module"
import { readdirSync, writeFileSync } from "node:fs"

const pnpm = "node_modules/.pnpm"
const dir = readdirSync(pnpm).find((d) => d.startsWith("sharp@"))
const sharp = createRequire(import.meta.url)(
  `${process.cwd()}/${pnpm}/${dir}/node_modules/sharp`
)

const W = 1200
const H = 900
const ICE = "#d8eaff"
const NAVY = "#061a5c"
const COBALT = "#0543a4"
// Step centres (x, y) and links, in a layered arrangement.
const n = {
  a: [600, 120],
  b: [380, 250],
  c: [820, 250],
  d: [600, 380],
  e: [380, 510],
  f: [820, 510],
  g: [600, 640],
}
const links = [
  ["a", "b"],
  ["a", "c"],
  ["b", "d"],
  ["c", "d"],
  ["d", "e"],
  ["d", "f"],
  ["e", "g"],
  ["f", "g"],
]
// The path that is lit: a -> c -> d -> f -> g.
const lit = new Set(["a>c", "c>d", "d>f", "f>g"])
const litNodes = new Set(["a", "c", "d", "f", "g"])
const NW = 230
const NH = 76

let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><radialGradient id="g" cx="50%" cy="30%" r="75%"><stop offset="0" stop-color="#0a56c4"/><stop offset="0.55" stop-color="${COBALT}"/><stop offset="1" stop-color="${NAVY}"/></radialGradient>
<pattern id="p" width="52" height="52" patternUnits="userSpaceOnUse"><circle cx="26" cy="26" r="1.5" fill="#e8261c" opacity="0.45"/></pattern></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/><rect width="${W}" height="${H}" fill="url(#p)"/>`

for (const [from, to] of links) {
  const [x1, y1] = n[from]
  const [x2, y2] = n[to]
  const on = lit.has(`${from}>${to}`)
  const sy = y1 + NH / 2
  const ey = y2 - NH / 2
  const my = (sy + ey) / 2
  svg += `<path d="M${x1} ${sy} C${x1} ${my} ${x2} ${my} ${x2} ${ey}" fill="none" stroke="${on ? ICE : "#6f9bd6"}" stroke-width="${on ? 5 : 3}" opacity="${on ? 1 : 0.55}"/>`
  svg += `<path d="M${x2 - 9} ${ey - 14} L${x2} ${ey} L${x2 + 9} ${ey - 14}" fill="none" stroke="${on ? ICE : "#6f9bd6"}" stroke-width="${on ? 5 : 3}" opacity="${on ? 1 : 0.55}"/>`
}
for (const [id, [x, y]] of Object.entries(n)) {
  const on = litNodes.has(id)
  const fill = on ? ICE : NAVY
  const bar = on ? "#6f87b3" : "#4a68a0"
  svg += `<rect x="${x - NW / 2}" y="${y - NH / 2}" width="${NW}" height="${NH}" rx="6" fill="${fill}" stroke="${on ? ICE : "#6f9bd6"}" stroke-width="3"/>`
  svg += `<rect x="${x - NW / 2 + 26}" y="${y - 14}" width="${NW - 90}" height="12" rx="6" fill="${bar}"/>`
  svg += `<rect x="${x - NW / 2 + 26}" y="${y + 8}" width="${NW - 140}" height="10" rx="5" fill="${bar}" opacity="0.7"/>`
}
// The red rhombus marks the step the reader would be on.
const [sx, sy] = n.d
svg += `<path d="M${sx + NW / 2 - 22} ${sy - 18} l11 18 -11 18 -11 -18z" fill="#e8261c"/>`
svg += `</svg>`

writeFileSync("design/lesson-graph/cover.svg", svg)
await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile("src/assets/work/lesson-graph/cover.png")
console.log("cover.png written")
