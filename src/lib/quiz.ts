// Questions built from the atlas itself. The same key, age and seed always give the same questions, so a link is a whole quiz.
import { countries, countryName, eras, eventById, events, journeyById, type Bank, type Ev, type Quiz } from './data.ts'
import { eraAt, formatYear } from './time.ts'

export type Age = 'a' | 'b' | 'c'
export const AGES: Record<Age, string> = { a: 'Ages 7 to 10', b: 'Ages 11 to 13', c: 'Ages 14 to 18' }
export const FROM = { a: 7, b: 11, c: 14 } as const
export type Question = Quiz & { ev?: Ev; skill?: string; key?: string }
export type Topic = { title: string; question: string; evs: Ev[]; link: string; left?: number }

export const seeded = (seed: number) => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
export const shuffle = <T,>(a: readonly T[], rnd: () => number = Math.random): T[] => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

export const ENOUGH = 4
/** Keys: j.<journey>, c.<country>, a.<era>, s.<event>.<event> for a teacher's own list. With an age, stories for older pupils are left out. */
export function topicOf(key: string, age?: Age): Topic | null {
  const [kind, ...rest] = key.split('.'), id = rest.join('.')
  const ok = (t: Topic) => { const evs = age ? t.evs.filter((e) => (e.m ?? 7) <= FROM[age]) : t.evs; return evs.length >= ENOUGH ? { ...t, evs, left: t.evs.length - evs.length } : null }
  if (kind === 'j') { const j = journeyById.get(id); return j ? ok({ title: j.title, question: j.question, evs: j.stops.map((s) => eventById.get(s)!), link: `j/${id}/0` }) : null }
  if (kind === 'c') { const c = countries.find((x) => x.cc === id); return c ? ok({ title: c.n, question: `What made ${c.n} the country it is today?`, evs: events.filter((e) => e.cc === id), link: `c/${id}` }) : null }
  if (kind === 'a') { const a = eras.find((x) => x.id === id); return a ? ok({ title: a.name, question: 'What was happening in different parts of the world at the same time?', evs: events.filter((e) => eraAt(e.y) === a), link: '' }) : null }
  if (kind === 's') return ok({ title: 'Chosen stories', question: 'What connects these events?', evs: [...new Set(rest)].map((x) => eventById.get(x)).filter((e): e is Ev => !!e), link: '' })
  return null
}

/** True when nobody can argue about which of the two came first. */
export const apart = (a: Ev, b: Ev) => formatYear(a.y) !== formatYear(b.y) && Math.abs(a.y - b.y) > (a.a || b.a ? (2026 - Math.min(a.y, b.y)) * 0.03 : 0)
/** Up to n events in order of time, no two of them too close to put in order. */
export function sample(evs: Ev[], n: number, rnd: () => number): Ev[] {
  const out: Ev[] = []
  for (const e of shuffle(evs, rnd)) if (out.length < n && out.every((x) => apart(x, e))) out.push(e)
  return out.sort((a, b) => a.y - b.y)
}
/** Can this event be pinned to one country? A Moon landing, a world war or an online invention cannot. */
export const placed = (e: Ev) => !e.w

const near = (y: number, rnd: () => number): number[] => {
  const age = 2026 - y, step = age > 1e6 ? age * 0.35 : age > 12000 ? age * 0.3 : age > 1500 ? 400 : age > 400 ? 120 : age > 60 ? 25 : 8
  const k = Math.floor(rnd() * 3), round = (v: number) => { const s = step >= 100 ? 10 ** Math.floor(Math.log10(step)) : 1; return Math.round(v / s) * s || 1 }
  return [-2, -1, 1, 2].map((i) => round(y + (i - (k - 1) * 0.3) * step)).filter((v) => v <= 2026 && Math.abs(v - y) > step * 0.3)
}
/** Half of the questions, at least, come from the prepared bank when it covers the topic: those ask why, not only when. */
export function makeQuestions(evs: Ev[], age: Age, seed: number, n: number, bank: Bank = {}): Question[] {
  const rnd = seeded(seed + 1), wrongs = age === 'a' ? 2 : 3, out: Question[] = [], used = new Set<string>()
  const add = (q: string, right: string, wrong: string[], explanation: string, ev?: Ev, skill?: string, key?: string) => {
    const w = [...new Set(wrong)].filter((x) => x !== right).slice(0, wrongs)
    if (!w.length || used.has(q)) return
    used.add(q); const options = shuffle([right, ...w], rnd); out.push({ question: q, options, correctIndex: options.indexOf(right), explanation, ev, skill, key })
  }
  const deck = shuffle(evs, rnd), ccs = new Set(evs.map((e) => e.cc)), others = (e: Ev) => shuffle(evs.filter((x) => x !== e), rnd)
  for (const e of deck) { if (out.length >= Math.ceil(n * (age === 'a' ? 0.5 : 0.7))) break; const b = bank[e.id]; if (b) add(b.question, b.options[b.correctIndex], b.options.filter((_, i) => i !== b.correctIndex), b.explanation, undefined, b.skill, e.id) }
  const kinds = [
    (e: Ev) => add(`Which event is this? ${e.s}`, e.t, others(e).map((x) => x.t), `${e.t}, ${formatYear(e.y, e.a)}.`),
    (e: Ev) => placed(e) && ccs.size > 2 && add(`In which country today did this happen? ${e.t}`, countryName(e.cc), others(e).filter(placed).map((x) => countryName(x.cc)), `${e.p}. ${e.s}`, e),
    (e: Ev) => { const o = others(e).find((x) => apart(x, e) && Math.abs(x.y - e.y) > Math.max(3, (2026 - e.y) * 0.04)); if (!o) return; const [f, l] = e.y < o.y ? [e, o] : [o, e]; add(`Which came first: “${e.t}” or “${o.t}”?`, f.t, [l.t], `${f.t}: ${formatYear(f.y, f.a)}. ${l.t}: ${formatYear(l.y, l.a)}.`) },
    (e: Ev) => !e.w && add(`Which date is closest? ${e.t}`, formatYear(e.y, e.a), shuffle(near(e.y, rnd), rnd).map((y) => formatYear(y, e.a)), e.s, e),
  ]
  const plan = age === 'a' ? [1, 2, 0] : [0, 1, 2, 3]
  for (let i = 0; out.length < n && i < n * 8; i++) kinds[plan[i % plan.length]](deck[(i + Math.floor(i / deck.length)) % deck.length])
  return shuffle(out, rnd)
}
export const SKILLS: Record<string, string> = { cause: 'Why did it happen?', change: 'What changed?', evidence: 'How do we know?', compare: 'What is the same, what is different?', matter: 'Why does it matter?' }
/** Questions of the bank by key, with the options in a new order each time. */
export const fromBank = (bank: Bank, keys: string[]): Question[] => keys.filter((k) => bank[k]).map((key) => { const q = bank[key], options = shuffle(q.options); return { ...q, options, correctIndex: options.indexOf(q.options[q.correctIndex]), key } })
export const storyOf = (key: string) => key.split('~')[0]
