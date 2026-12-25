// Finds answers inside the atlas. Everything happens on the device: no question is sent anywhere.
import { countryName, events, type Ev, type Faq, type Play } from './data.ts'

const STOP = new Set('a an and are as at be been by can could did do does for from had has have he her his how i in into is it its me my of on or our people she should so some than that the their them then there these they this to us was we were what when where which who whom whose why will with would you your about happen happened tell mean means really use used start get'.split(' '))
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f’']/g, '').toLowerCase()
const stem = (w: string) => (w.length > 4 ? w.replace(/ies$/, 'y').replace(/(?<=.{3})(ing|ed|es|s)$/, '') : w)
export const words = (s: string) => [...new Set((fold(s).match(/[a-z0-9]+/g) ?? []).filter((w) => !STOP.has(w)).map(stem))]

type Entry = Play['glossary'][number]
type Doc = { w: Map<string, number> } & ({ faq: Faq } | { term: Entry } | { ev: Ev })
export type Index = { docs: Doc[]; df: Map<string, number> }
export type Found = { answers: Faq[]; terms: Entry[]; stories: Ev[]; /** the words we searched for, when a spelling was corrected */ meant: string }

export function buildIndex(faq: Faq[], glossary: Entry[]): Index {
  const doc = (parts: [string, number][]) => { const w = new Map<string, number>(); for (const [text, v] of parts) for (const t of words(text)) w.set(t, Math.max(w.get(t) ?? 0, v)); return w }
  const docs: Doc[] = [
    ...faq.map((f) => ({ faq: f, w: doc([[f.q, 1], [f.also, 1], [f.a, 0.35]]) })),
    ...glossary.map((g) => ({ term: g, w: doc([[g.term, 1], [g.matches.join(' '), 1], [g.simple, 0.2]]) })),
    ...events.map((e) => ({ ev: e, w: doc([[e.t, 1], [e.id.replace(/-/g, ' '), 0.9], [`${e.p} ${countryName(e.cc)}`, 0.6], [e.s, 0.5], [String(Math.abs(e.y)), 0.8]]) })),
  ]
  const df = new Map<string, number>(); for (const d of docs) for (const t of d.w.keys()) df.set(t, (df.get(t) ?? 0) + 1)
  return { docs, df }
}
/** Letters that have to change to turn one word into the other. A swap of two neighbours counts as one. */
function distance(a: string, b: string): number {
  const d = [Array.from({ length: b.length + 1 }, (_, j) => j)]
  for (let i = 1; i <= a.length; i++) { d[i] = [i]; for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1) } }
  return d[a.length][b.length]
}
/** The nearest word the atlas knows, but only when it is very close, so that a word we do not have stays as it is. */
function correct(w: string, df: Index['df']): string {
  if (df.has(w) || w.length < 4 || /\d/.test(w)) return w
  let best = w, k = 9
  for (const [v, n] of df) {
    if (v[0] !== w[0] || Math.abs(v.length - w.length) > 2) continue
    const x = distance(w, v), max = w.length === 4 ? (v.length > 4 ? 1 : 0) : w.length > 6 && v.slice(0, 4) === w.slice(0, 4) ? 2 : 1
    if (x <= max && x - Math.min(n, 50) / 200 < k) { k = x - Math.min(n, 50) / 200; best = v }
  }
  return best
}
export function ask(q: string, { docs, df }: Index): Found {
  const raw = words(q), ws = raw.map((w) => correct(w, df)), idf = (w: string) => Math.log(1 + docs.length / (1 + (df.get(w) ?? 0))), all = ws.reduce((s, w) => s + idf(w), 0) || 1
  const hits = docs.map((d) => ({ d, s: ws.reduce((s, w) => s + (d.w.get(w) ?? 0) * idf(w), 0) / all })).filter((x) => x.s > 0.24).sort((a, b) => b.s - a.s)
  const top = <K extends string>(k: K, min: number, n: number) => { const l = hits.filter((x) => k in x.d), m = Math.max(min, (l[0]?.s ?? 0) * 0.62); return l.filter((x) => x.s >= m).slice(0, n).map((x) => (x.d as unknown as Record<K, unknown>)[k]) }
  return { answers: top('faq', 0.5, 3) as Faq[], terms: top('term', 0.6, 2) as Entry[], stories: top('ev', 0.3, 6) as Ev[], meant: ws.some((w, i) => w !== raw[i]) ? ws.join(' ') : '' }
}
