import fs from 'node:fs'
import vm from 'node:vm'
import { createRequire } from 'node:module'
import { ALIAS } from '../content/world.mjs'
const require = createRequire(import.meta.url)

export const LEGACY_CC = { 'new-zealand': 'NZ', australia: 'AU', japan: 'JP', korea: 'KR', malaysia: 'MY', singapore: 'SG', taiwan: 'TW', china: 'CN', india: 'IN', russia: 'RU', uae: 'AE', iran: 'IR', iraq: 'IQ', palestine: 'PS', egypt: 'EG', turkey: 'TR', 'united-kingdom': 'GB', france: 'FR', germany: 'DE', italy: 'IT', spain: 'ES', greece: 'GR', netherlands: 'NL', poland: 'PL', 'united-states': 'US', canada: 'CA', mexico: 'MX', cuba: 'CU' }
export const WORLD = require('world-countries')
export const COUNTRIES = WORLD.filter((c) => c.unMember || ['TWN', 'PSE', 'VAT', 'UNK'].includes(c.cca3))

// House style: no em dashes anywhere in the app.
export const clean = (v) => typeof v === 'string'
  ? v.replace(/\s*—\s*/g, ', ').replace(/, (and|but|or|yet) /g, ', $1 ').trim()
  : Array.isArray(v) ? v.map(clean)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)])) : v

export function loadLegacy() {
  const w = {}
  const ctx = vm.createContext({ window: w })
  for (const f of fs.readdirSync('content/legacy')) vm.runInContext(fs.readFileSync('content/legacy/' + f, 'utf8'), ctx)
  return clean(JSON.parse(JSON.stringify(w)))
}

const DOMAIN = { economics: 'trade', culture: 'arts', science: 'science', medicine: 'science', law: 'power', history: 'power' }
const legacyDomain = (e) => DOMAIN[e.domain] || DOMAIN[e.aspect] || 'power'
const wikiTitle = (url) => decodeURIComponent(url.split('/wiki/')[1].split('#')[0]).replace(/_/g, ' ')

export function loadEvents() {
  const w = loadLegacy()
  const out = []
  const ccByName = Object.fromEntries(w.CHRONO_NATIONS.map((n) => [n.country, LEGACY_CC[n.id]]))
  const add = (e, cc) => {
    if (ALIAS[e.id]) return
    const wiki = e.articles?.find((a) => /en\.wikipedia\.org\/wiki\//.test(a.url))
    const lens = w.CHRONO_EVENT_LENSES[e.id] || {}
    out.push({
      id: e.id, year: e.year, approx: /^c\./.test(e.yearLabel || ''), domain: legacyDomain(e), cc: cc || ccByName[e.country] || findCc(e),
      lat: e.coords[1], lon: e.coords[0], place: e.location, title: e.title, wiki: wiki ? wikiTitle(wiki.url) : e.title,
      summary: e.summary, story: e.story, why: e.whyItMattered, kid: lens.kidSummary || e.kidSummary, fun: lens.funFact || e.funFact,
      evidence: e.evidence, figures: e.keyFigures, books: e.books, chain: lens.causalChain, life: lens.dailyLife,
    })
  }
  w.CHRONO_EVENTS.forEach((e) => add(e))
  for (const [n, d] of Object.entries(w.CHRONO_DEEP_CHRONICLES)) d.domesticEvents.forEach((e) => add(e, LEGACY_CC[n]))
  for (const f of fs.readdirSync('content/events')) {
    for (const line of fs.readFileSync('content/events/' + f, 'utf8').split(/\r?\n/)) {
      if (!line || line[0] === '#') continue
      const [id, y, domain, cc, ll, place, title, wiki, summary, why, kid] = line.split('|')
      if (ALIAS[id]) continue
      const [lat, lon] = ll.split(',').map(Number)
      out.push({ id, year: +y.replace('~', ''), approx: y[0] === '~', domain, cc, lat, lon, place, title, wiki, summary, why: [why], kid })
    }
  }
  const byId = new Map(out.map((e) => [e.id, e]))
  for (const [id, s] of Object.entries(loadStories())) {
    if (!byId.has(id)) throw new Error('story without event: ' + id)
    Object.assign(byId.get(id), s)
  }
  return out.sort((a, b) => a.year - b.year)
}

// content/stories: "@id", then paragraphs. "? " how we know, "! " fun fact, "+ " Name: role; Name: role
export function loadStories() {
  const all = {}
  let s
  for (const f of fs.readdirSync('content/stories')) for (const line of fs.readFileSync('content/stories/' + f, 'utf8').split(/\r?\n/)) {
    if (!line.trim() || line[0] === '#') continue
    if (line[0] === '@') { const id = line.slice(1).trim(); if (all[id]) throw new Error('two stories: ' + id); s = all[id] = { story: [] }; continue }
    const rest = line.slice(2).trim()
    if (line.startsWith('? ')) s.evidence = rest
    else if (line.startsWith('! ')) s.fun = rest
    else if (line.startsWith('+ ')) s.figures = rest.split('; ').map((x) => { const i = x.indexOf(': '); if (i < 0) throw new Error('bad figure: ' + x); return { name: x.slice(0, i), role: x.slice(i + 2) } })
    else s.story.push(line.trim())
  }
  return all
}
function findCc(e) {
  const c = WORLD.find((c) => c.name.common === e.country || c.altSpellings.includes(e.country))
  if (!c) throw new Error(`No country for ${e.id}: ${e.country}`)
  return c.cca2
}
export const resolveId = (id) => ALIAS[id] || id

export function loadCountries() {
  return fs.readFileSync('content/countries.txt', 'utf8').split(/\r?\n/).filter((l) => l && l[0] !== '#').map((l) => {
    const [cc, tagline, ms] = l.split('|')
    return { cc, tagline, milestones: ms.split('; ').map((m) => { const [, a, y, t] = m.match(/^(~?)(-?\d+): (.+)$/); return [+y, t, a ? 1 : 0] }) }
  })
}
