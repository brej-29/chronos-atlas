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

/** Short extracts from original sources. `raw` keeps line-end hyphens and page marks of the scan, `text` is for reading. */
export function loadVoices() {
  return Object.fromEntries(rows('content/voices.txt').map((l) => {
    const [id, who, raw, ask, key, note, link] = l.split('|')
    if (!link) throw new Error('voice: ' + l.slice(0, 60))
    const text = raw.replace(/\s*\[Page \d+\]/g, '').replace(/([a-z])- ([a-z])/g, '$1$2').replace(/--/g, ', ').replace(/ \.\.\. /g, ' … ')
    return [id, { who, raw, text: text === text.toUpperCase() ? text[0] + text.slice(1).toLowerCase() : text, ask, key, note, link }]
  }))
}
const rows = (f) => fs.readFileSync(f, 'utf8').split(/\r?\n/).filter((l) => l.trim() && l[0] !== '#')

/** Age advice, calm notes and events without one place, from content/flags.txt. */
export function loadFlags() {
  const out = { age: {}, care: {}, wide: new Set() }; let mode = '', age = 0
  for (const l of rows('content/flags.txt')) {
    if (l[0] === '@') { [mode, age] = l.slice(1).split(' '); continue }
    if (mode === 'care') { const [id, text] = l.split('|'); out.care[id] = text } else for (const id of l.trim().split(/\s+/)) mode === 'age' ? (out.age[id] = +age) : out.wide.add(id)
  }
  return out
}
/** Lessons and their questions. A question belongs to one event and is stored under its id, a second one for the same event under id~2. */
export function loadLessons() {
  const lessons = {}, bank = {}; let cur
  for (const f of fs.readdirSync('content/lessons')) for (const l of rows('content/lessons/' + f)) {
    if (l[0] === '@') { const id = l.slice(1).trim(); if (lessons[id]) throw new Error('two lessons: ' + id); cur = lessons[id] = { qs: [] }; continue }
    if (l.startsWith('q ')) {
      const [ev, skill, question, right, a, b, explanation] = l.slice(2).split(' | ').map((x) => x.trim())
      if (!explanation || !['cause', 'change', 'evidence', 'compare', 'matter'].includes(skill)) throw new Error('question: ' + l.slice(0, 90))
      let key = ev; for (let n = 2; bank[key]; n++) key = `${ev}~${n}`
      // the place of the right answer is fixed by the text, so that a build always gives the same file
      const at = [...question].reduce((s, c) => s + c.charCodeAt(0), 0) % 3, options = [a, b]; options.splice(at, 0, right)
      bank[key] = { question, options, correctIndex: at, explanation, skill }; cur.qs.push(key); continue
    }
    const i = l.indexOf(': '), k = l.slice(0, i), v = l.slice(i + 2)
    if (k === 'myth') cur.myth = v.split(' | '); else if (['idea', 'do', 'talk', 'care'].includes(k)) cur[k === 'do' ? 'make' : k] = v; else throw new Error('lesson line: ' + l.slice(0, 60))
  }
  return { lessons, bank }
}
export function loadUnits() {
  const out = []; let frame, url
  for (const l of rows('content/units.txt')) { if (l[0] === '@') [frame, url] = l.slice(1).split('|'); else { const [stage, title, keys] = l.split('|'); out.push({ frame, url, stage, title, keys: keys.split(' ') }) } }
  return out
}
export const loadFaq = () => rows('content/faq.txt').map((l) => { const [q, also, a, evs] = l.split('|'); if (!a) throw new Error('faq: ' + q); return { q, also, a, evs: (evs ?? '').split(' ').filter(Boolean) } })
/** Shorter tellings for ages 7 to 10: "@id", then paragraphs. */
export function loadYoung() {
  const out = {}; let cur
  for (const l of rows('content/young.txt')) if (l[0] === '@') { const id = l.slice(1).trim(); if (out[id]) throw new Error('two young stories: ' + id); cur = out[id] = [] } else cur.push(l.trim())
  return out
}
const KINDS = [
  ['book', /openlibrary|yalebooks|press\.princeton|cup\.columbia|hup\.harvard|cornellpress|press\.syr/],
  ['news', /thehindu|timesofindia|indianexpress|deccanherald|washingtonpost|nytimes|theguardian|bbc\.|apnews|reuters|telanganatoday|openthemagazine|hansindia|onmanorama|theprint|lrt\.lt|smithsonianmag|nationalgeographic|theconversation|archive\.archaeology/],
  ['time', /gutenberg|avalon|perseus|treaties\.un|docs\.un|digitallibrary\.un|nsarchive|hansard|indiacode|legislative\.gov|supremecourt|sourcebooks\.fordham|fordham\.edu|oracc|presidency\.ucsb|darwinproject|memory\.loc|classics\.mit|penelope\.uchicago|cudl\.lib|parliament|archives\.gov|mkgandhi|digital\.library\.upenn/],
  ['reference', /britannica|worldhistory\.org|iranicaonline|banglapedia|plato\.stanford|mathshistory|www-history|teara|canadianencyclopedia|historisches-lexikon|nobelprize|history\.state/],
  ['museum', /museum|unesco|moma|artic\.edu|si\.edu|nps\.gov|nma\.gov|iwm\.org|rmg\.co|bl\.uk|loc\.gov|nationalarchives|nam\.ac|nhm\.ac|amnh|asi\.nic|computerhistory|exploratorium|sciencemuseum|indianculture|nasa\.gov|isro|home\.cern|ushmm|slavevoyages|jenner|fi\.edu|mpm\.edu|peabody|nalanda\.nic|ignca|usgs|noaa|who\.int|cdc\.gov|worldbank|imf\.org|\bun\.org|ohchr|olympics|cern\.ch/],
]
export const kindOf = (url) => { const h = new URL(url).hostname; return KINDS.find(([, re]) => re.test(h))?.[0] ?? 'research' }
