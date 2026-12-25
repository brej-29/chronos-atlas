import { eras, pop, type Region } from './data.ts'

export const NOW = 2026
const ago = (y: number) => NOW - y
const isLog = (id: string) => id === 'deep' || id === 'stone'
const total = eras.reduce((s, e) => s + e.weight, 0)

// Bands run from the top (today) down to the bottom (the young Earth), like layers in the ground.
export const bands = (() => {
  let at = 0
  return [...eras].reverse().map((era) => { const h = era.weight / total, b = { era, top: at, h }; at += h; return b })
})()

export const eraAt = (y: number) => eras.find((e) => y >= e.start && y < e.end) ?? (y < eras[0].start ? eras[0] : eras.at(-1)!)

/** Year to depth: 0 is today, 1 is the formation of the Earth. Older eras are logarithmic. */
export function depth(y: number): number {
  const era = eraAt(y), b = bands.find((x) => x.era === era)!
  const yy = Math.min(Math.max(y, era.start), era.end)
  const f = isLog(era.id) ? Math.log(ago(yy) / ago(era.end)) / Math.log(ago(era.start) / ago(era.end)) : (era.end - yy) / (era.end - era.start)
  return b.top + f * b.h
}
export function yearAtDepth(d: number): number {
  const c = Math.min(Math.max(d, 0), 1), b = bands.find((x) => c <= x.top + x.h) ?? bands.at(-1)!
  const f = (c - b.top) / b.h, { start, end, id } = b.era
  const y = isLog(id) ? NOW - ago(end) * Math.pow(ago(start) / ago(end), f) : end - f * (end - start)
  return snap(Math.min(Math.max(y, start), end - (end === NOW ? 0 : 1)))
}
/** Rounds to a step that suits the age, and skips the year 0, which never existed. */
export function snap(y: number): number {
  const a = ago(y)
  const step = a > 1e9 ? 1e7 : a > 1e8 ? 1e6 : a > 1e7 ? 1e5 : a > 1e6 ? 1e4 : a > 1e5 ? 1000 : a > 12000 ? 100 : a > 5000 ? 10 : 1
  return Math.round(y / step) * step || 1
}

const trim = (n: number, d: number) => String(+n.toFixed(d))
export function splitYear(y: number): { n: string; unit: string } {
  const a = ago(y)
  if (a >= 1e9) return { n: trim(a / 1e9, 2), unit: 'billion years ago' }
  if (a >= 1e6) return { n: trim(a / 1e6, a < 1e8 ? 1 : 0), unit: 'million years ago' }
  if (y <= -12000) return { n: (Math.round(a / 500) * 500).toLocaleString('en'), unit: 'years ago' }
  return y < 0 ? { n: Math.round(-y).toLocaleString('en', { useGrouping: y <= -10000 }), unit: 'BCE' } : { n: String(Math.round(y)), unit: 'CE' }
}
/** Close enough in time to call it the same moment: within 30 years lately, within some percent long ago. */
export const sameTime = (a: number, b: number) => Math.abs(a - b) <= Math.max(30, Math.min(ago(a), ago(b)) * 0.06)
export function formatYear(y: number, approx?: 0 | 1): string {
  const { n, unit } = splitYear(y)
  return `${approx ? 'about ' : ''}${n}${unit === 'CE' && y >= 1000 ? '' : ' ' + unit}`
}
/** How far away that is in human terms, or nothing when people are not the right measure. */
export function lifetimes(y: number): string {
  const g = Math.round(ago(y) / 25)
  return g < 2 || y < -300000 ? '' : g < 5 ? `when your ${['', '', 'grandparents', 'great-grandparents', 'great-great-grandparents'][g]} may have been alive` : `about ${(g > 1000 ? Math.round(g / 100) * 100 : g > 100 ? Math.round(g / 10) * 10 : g).toLocaleString('en')} generations ago`
}
/** Accepts "1969", "500 BC", "44 bce", "66 million years ago". */
export function parseYear(s: string): number | null {
  const m = s.trim().toLowerCase().replace(/,/g, '').match(/^(-?[\d.]+)\s*(million|billion)?\s*(years ago|ya|bce|bc|ce|ad)?$/)
  if (!m) return null
  let v = +m[1] * (m[2] === 'million' ? 1e6 : m[2] === 'billion' ? 1e9 : 1)
  if (Number.isNaN(v)) return null
  if (/ago|ya/.test(m[3] ?? '') || m[2]) v = NOW - v
  else if (/^b/.test(m[3] ?? '')) v = -v
  return v > NOW || v < eras[0].start ? null : v || 1
}

function interp(ys: number[], vs: number[], y: number): number | null {
  if (y < ys[0]) return null
  for (let i = 1; i < ys.length; i++) if (y <= ys[i]) return vs[i - 1] * Math.pow((vs[i] || 1) / (vs[i - 1] || 1), (y - ys[i - 1]) / (ys[i] - ys[i - 1]))
  return vs.at(-1)!
}
export const worldPop = (y: number) => interp(pop.years, pop.world, y)
export function popShare(r: Region, y: number): number | null {
  const all = Object.values(pop.regions).map((v) => interp(pop.years, v, y) ?? 0), sum = all.reduce((a, b) => a + b, 0)
  return sum && y >= pop.years[0] ? (interp(pop.years, pop.regions[r], y) ?? 0) / sum : null
}
export const people = (n: number) => n >= 1e9 ? `${trim(n / 1e9, n >= 2e9 ? 1 : 2)} billion` : n >= 1e6 ? `${trim(n / 1e6, n < 1e7 ? 1 : 0)} million` : Math.round(n).toLocaleString('en')
