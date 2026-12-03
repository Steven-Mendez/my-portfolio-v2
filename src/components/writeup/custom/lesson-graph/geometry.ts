/**
 * Drawing helpers for the graphs of the Lesson Graph page, run on the server
 * (in the components' frontmatter): where an arrow leaves one box and enters
 * another, and its head. Pure geometry; nothing here reaches the browser.
 */
export interface Box {
  /** Centre of the box. */
  x: number
  y: number
  w: number
  h: number
}

type Point = [number, number]

/** Where a line from the box's centre towards `to` leaves the box's edge. */
function onEdge(box: Box, to: Point): Point {
  const dx = to[0] - box.x
  const dy = to[1] - box.y
  if (dx === 0 && dy === 0) return [box.x, box.y]
  const k = Math.min(
    dx === 0 ? Infinity : box.w / 2 / Math.abs(dx),
    dy === 0 ? Infinity : box.h / 2 / Math.abs(dy)
  )
  return [box.x + dx * k, box.y + dy * k]
}

const round = (n: number) => Math.round(n * 10) / 10

/**
 * An arrow between two boxes: the path of its line and the path of its
 * open head. Boxes in the same column but not neighbours get an arc that
 * bows out to the right, so the line does not run through the boxes between.
 */
export function link(
  from: Box,
  to: Box,
  bow = 0
): { line: string; head: string } {
  let start: Point
  let end: Point
  let line: string
  let tail: Point
  if (bow) {
    // From the right edge of one box to the right edge of the other.
    start = [from.x + from.w / 2, from.y]
    end = [to.x + to.w / 2, to.y]
    const cx = start[0] + bow
    line = `M${round(start[0])} ${round(start[1])} C${round(cx)} ${round(start[1])} ${round(cx)} ${round(end[1])} ${round(end[0])} ${round(end[1])}`
    tail = [end[0] + bow * 0.6, end[1]]
  } else {
    start = onEdge(from, [to.x, to.y])
    end = onEdge(to, [from.x, from.y])
    line = `M${round(start[0])} ${round(start[1])} L${round(end[0])} ${round(end[1])}`
    tail = start
  }
  const ang = Math.atan2(end[1] - tail[1], end[0] - tail[0])
  const s = 7
  const a1 = ang + Math.PI * 0.85
  const a2 = ang - Math.PI * 0.85
  const head = `M${round(end[0] + Math.cos(a1) * s)} ${round(end[1] + Math.sin(a1) * s)} L${round(end[0])} ${round(end[1])} L${round(end[0] + Math.cos(a2) * s)} ${round(end[1] + Math.sin(a2) * s)}`
  return { line, head }
}

/** A vertical S-curve from the bottom of one box to the top of another. */
export function drop(from: Box, to: Box): { line: string; head: string } {
  const x1 = from.x
  const y1 = from.y + from.h / 2
  const x2 = to.x
  const y2 = to.y - to.h / 2
  const my = (y1 + y2) / 2
  const line = `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`
  const head = `M${x2 - 6} ${y2 - 9} L${x2} ${y2} L${x2 + 6} ${y2 - 9}`
  return { line, head }
}
