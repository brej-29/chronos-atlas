// Lists every date in content/ that does not appear in its Wikipedia article, for a person to look at.
import fs from 'node:fs'
import { loadEvents, loadCountries, COUNTRIES } from './lib.mjs'
const pages = JSON.parse(fs.readFileSync('.cache/wiki/pages.json')), name = Object.fromEntries(COUNTRIES.map((c) => [c.cca2, c.name.common]))
const nums = (t) => new Set((pages[t]?.nums ?? []).map(Number))
const found = (y, approx, set) => {
  const a = Math.abs(y), ago = 2026 - y
  if (set.has(a)) return true
  if (ago >= 12000) return [...set].some((n) => [n, n * 1000, n * 1e6, n * 1e9].some((v) => v > 0 && Math.abs(v - ago) / ago < 0.08))
  const slack = approx ? Math.max(3, a * 0.03) : 0
  return [...set].some((n) => Math.abs(n - a) <= slack) || (approx && set.has(Math.ceil(a / 100)))
}
const ev = loadEvents().filter((e) => !found(e.year, e.approx, nums(e.wiki)))
console.log(`EVENTS ${ev.length} of ${loadEvents().length}`); for (const e of ev) console.log(`${e.id} ${e.approx ? '~' : ''}${e.year} ${e.title} [${e.wiki}]`)
let n = 0, bad = []
for (const c of loadCountries()) { const s = new Set([...nums(name[c.cc]), ...nums('History of ' + name[c.cc])]); for (const [y, t, a] of c.milestones) { n++; if (!found(y, a, s)) bad.push(`${c.cc} ${a ? '~' : ''}${y} ${t}`) } }
console.log(`MILESTONES ${bad.length} of ${n}`); console.log(bad.join('\n'))
