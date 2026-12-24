import type { Feature, Geometry, Position } from 'geojson'

export type Polity = { n: string; s: string; b: number }
export type Shape = { f: Feature<Geometry, Polity>; box: [number, number, number, number]; area: number }

const polys = (g: Geometry): Position[][][] => (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [])
export const toShapes = (fs: Feature<Geometry, Polity>[]): Shape[] => fs.filter((f) => f.geometry).map((f) => {
  const box: Shape['box'] = [180, 90, -180, -90]
  let area = 0
  for (const p of polys(f.geometry)) {
    const r = p[0]
    let a = 0
    for (let i = 0; i < r.length; i++) {
      const [x, y] = r[i], [x2, y2] = r[(i + 1) % r.length]
      box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y)
      a += (x * y2 - x2 * y) * Math.cos((y * Math.PI) / 180)
    }
    area += Math.abs(a) / 2
  }
  return { f, box, area }
})
/** Even-odd test on a flat lon/lat plane. */
export function contains(g: Geometry, [x, y]: [number, number]): boolean {
  for (const poly of polys(g)) {
    let inside = false
    for (const ring of poly) for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j]
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside
    }
    if (inside) return true
  }
  return false
}
export const polityAt = (shapes: Shape[], p: [number, number]) =>
  shapes.filter(({ f, box }) => p[0] >= box[0] && p[0] <= box[2] && p[1] >= box[1] && p[1] <= box[3] && contains(f.geometry, p)).sort((a, b) => a.area - b.area)[0]?.f.properties
/** Middle of the largest polygon, good enough to hang a label on. */
export function anchor(s: Shape): [number, number] {
  let best: Position[] = [], big = 0
  for (const p of polys(s.f.geometry)) { let a = 0; const r = p[0]; for (let i = 0; i < r.length - 1; i++) a += r[i][0] * r[i + 1][1] - r[i + 1][0] * r[i][1]; if (Math.abs(a) > big) { big = Math.abs(a); best = r } }
  let a = 0, cx = 0, cy = 0
  for (let i = 0; i < best.length - 1; i++) { const k = best[i][0] * best[i + 1][1] - best[i + 1][0] * best[i][1]; a += k; cx += (best[i][0] + best[i + 1][0]) * k; cy += (best[i][1] + best[i + 1][1]) * k }
  return a ? [cx / (3 * a), cy / (3 * a)] : [(s.box[0] + s.box[2]) / 2, (s.box[1] + s.box[3]) / 2]
}
export const kmBetween = (a: [number, number], b: [number, number]) => {
  const r = Math.PI / 180, s = Math.sin(((b[0] - a[0]) * r) / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(((b[1] - a[1]) * r) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(s))
}
