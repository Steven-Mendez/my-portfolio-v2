// Draws the Vidlog tile picture: a recording timeline with no words (video
// frames, keyboard and mouse tracks, red event marks, a playhead). It is an
// illustration, not a capture. Run: node design/vidlog/make-cover.mjs <path to sharp>
// Writes design/vidlog/cover.svg and src/assets/work/vidlog/cover.jpg.
import { writeFileSync } from "node:fs"
import { createRequire } from "node:module"
const sharp = createRequire(import.meta.url)(process.argv[2])

const W = 1200,
  H = 900
const ice = "#d8eaff",
  red = "#e8261c"
let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0543a4"/><stop offset=".55" stop-color="#061a5c"/><stop offset="1" stop-color="#04060f"/></linearGradient>
<pattern id="d" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1.2" fill="${red}" opacity=".35"/></pattern></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/><rect width="${W}" height="${H}" fill="url(#d)"/>`
const x0 = 70,
  x1 = 1130
// ruler
for (let x = x0; x <= x1; x += 20)
  s += `<line x1="${x}" x2="${x}" y1="150" y2="${x % 100 === x0 % 100 ? 176 : 164}" stroke="${ice}" stroke-opacity=".5"/>`
// video frames
for (let x = x0; x < x1; x += 56)
  s += `<rect x="${x}" y="200" width="50" height="86" fill="${ice}" fill-opacity="${0.1 + ((x / 56) % 3) * 0.04}" stroke="${ice}" stroke-opacity=".35"/>`
// keyboard track
s += `<rect x="${x0}" y="316" width="${x1 - x0}" height="84" fill="none" stroke="${ice}" stroke-opacity=".3"/>`
const keys = [
  90, 130, 142, 260, 300, 420, 455, 470, 590, 640, 700, 760, 800, 812, 930, 985,
  1040,
]
keys.forEach((x, i) => {
  if (i % 3 === 0)
    s += `<rect x="${x}" y="356" width="${40 + (i % 4) * 14}" height="3" fill="${red}"/>`
  s += `<path d="M${x} 340l7 14-7 14-7-14z" fill="${red}"/>`
})
// mouse track
s += `<rect x="${x0}" y="430" width="${x1 - x0}" height="84" fill="none" stroke="${ice}" stroke-opacity=".3"/>`
let p = "M" + x0 + " 480"
for (let x = x0; x <= x1; x += 14)
  p += `L${x} ${472 + Math.sin(x / 37) * 18 + Math.sin(x / 11) * 6}`
s += `<path d="${p}" fill="none" stroke="${ice}" stroke-opacity=".7" stroke-width="1.5"/>`
;[160, 350, 520, 690, 880, 1060].forEach(
  (x) =>
    (s += `<circle cx="${x}" cy="${472 + Math.sin(x / 37) * 18}" r="6" fill="${red}"/>`)
)
// playhead
s += `<line x1="640" x2="640" y1="130" y2="540" stroke="${red}" stroke-width="2"/><path d="M640 118l9 16-9 16-9-16z" fill="${red}"/>`
s += `</svg>`
writeFileSync("design/vidlog/cover.svg", s)
await sharp(Buffer.from(s))
  .jpeg({ quality: 88 })
  .toFile("src/assets/work/vidlog/cover.jpg")
