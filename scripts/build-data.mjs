// Merges content/ with the open datasets into the JSON the app loads.
import fs from 'node:fs'
import { feature } from 'topojson-client'
import { loadEvents, loadCountries, loadLegacy, COUNTRIES, WORLD, LEGACY_CC, resolveId, clean } from './lib.mjs'
import { toShapes, polityAt } from '../src/lib/geo.ts'
import { ERAS, THREADS, ROUTES } from '../content/world.mjs'
import { SHOWS } from '../content/shows.mjs'
import { shardOf, SHARDS } from '../src/lib/shard.ts'

const regionOf = (c) => {
  if (!c) return 'europe'
  if (c.region === 'Americas') return 'americas'
  if (c.region === 'Africa') return 'africa'
  if (c.region === 'Oceania' || c.subregion === 'South-Eastern Asia') return 'pacific'
  if (c.subregion === 'Eastern Asia') return 'eastasia'
  if (c.subregion === 'Western Asia' || c.cca2 === 'IR') return 'mideast'
  if (c.region === 'Asia') return 'southasia'
  return 'europe'
}
const byCc = Object.fromEntries(WORLD.map((c) => [c.cca2, c]))
const read = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f)) : d)
const w = loadLegacy(), events = loadEvents(), images = clean(read('content/images.json', {})), capitals = read('content/capitals.json', {})
const sources = clean(read('content/sources.json', {})), films = clean(read('content/films.json', {}))
const ids = new Set(events.map((e) => e.id)), yearOf = Object.fromEntries(events.map((e) => [e.id, e.year]))
const fail = (m) => { throw new Error(m) }

// ---------- events
const core = events.map((e) => ({
  id: e.id, y: e.year, ...(e.approx && { a: 1 }), d: e.domain, cc: e.cc, r: e.cc === 'AQ' ? 'pacific' : e.cc === 'GL' ? 'americas' : regionOf(byCc[e.cc]),
  lat: e.lat, lon: e.lon, p: e.place, t: e.title, s: e.summary, ...(images[e.id] && { i: 1 }),
}))
const details = Object.fromEntries(events.map((e) => {
  const c = e.chain && { cause: e.chain.cause, turn: e.chain.turningPoint, ripple: e.chain.ripple,
    from: ids.has(resolveId(e.chain.causeEventId)) ? resolveId(e.chain.causeEventId) : undefined, to: ids.has(resolveId(e.chain.rippleEventId)) ? resolveId(e.chain.rippleEventId) : undefined }
  const { file, artist, license, licenseUrl, page } = images[e.id] || {}
  return [e.id, { story: e.story, why: e.why, kid: e.kid, fun: e.fun, evidence: e.evidence, figures: e.figures, books: e.books, chain: c, life: e.life, wiki: e.wiki, sources: sources[e.id], film: films[e.id], img: file && { artist, license, licenseUrl, page } }]
}))

// ---------- threads and journeys share one shape
const sortStops = (s) => [...new Set(s.map(resolveId))].sort((a, b) => yearOf[a] - yearOf[b])
const threads = THREADS.map((t) => { t.stops.forEach((s) => ids.has(resolveId(s)) || fail(`thread ${t.id}: ${s}`)); return { ...t, stops: sortStops(t.stops) } })
const legacyDomain = { history: 'power', science: 'science', economics: 'trade', culture: 'arts', both: 'power' }
const journeys = w.CHRONO_JOURNEYS.map((j) => ({
  id: j.id, domain: legacyDomain[j.aspect] || 'power', title: j.title, question: j.subtitle, stops: j.stops.map((s) => resolveId(s.eventId)),
  bridges: Object.fromEntries(j.stops.map((s) => [resolveId(s.eventId), s.bridge])),
}))

// ---------- open data series
const csv = (f) => fs.readFileSync('.cache/raw/' + f, 'utf8').trim().split('\n').slice(1).map((l) => { const c = l.match(/("([^"]*)"|[^,]*)(,|$)/g).map((x) => x.replace(/,$/, '').replace(/^"|"$/g, '')); return [c[0], c[1], +c[2], +c[3]] })
const series = (f, keep) => { const o = {}; for (const [, code, y, v] of csv(f)) if (code && keep(y)) (o[code] ??= []).push([y, +v.toPrecision(3)]); return o }
let stats = read('content/stats.json')
if (!stats || process.argv.includes('--stats')) {
  const pop = series('owid_population.csv', (y) => y < 1700 || (y <= 1950 && y % 25 === 0) || (y > 1950 && y % 5 === 0) || y === 2023)
  const life = series('owid_life-expectancy.csv', (y) => y % 5 === 0 || y === 2023), gdp = series('owid_gdp-per-capita-maddison-project-database.csv', (y) => y % 10 === 0 || y === 2022)
  const code = (c) => (c.cca3 === 'UNK' ? 'OWID_KOS' : c.cca3)
  const regions = {}, years = pop.OWID_WRL.map((p) => p[0])
  for (const c of WORLD) { const s = pop[code(c)]; if (!s) continue; const r = regionOf(c), m = new Map(s); (regions[r] ??= years.map(() => 0)); years.forEach((y, i) => { regions[r][i] += m.get(y) || 0 }) }
  stats = { years, world: pop.OWID_WRL.map((p) => p[1]), regions: Object.fromEntries(Object.entries(regions).map(([k, v]) => [k, v.map((x) => +x.toPrecision(3))])),
    countries: Object.fromEntries(COUNTRIES.map((c) => [c.cca2, { pop: pop[code(c)], lifeExp: life[code(c)], gdp: gdp[code(c)] }])) }
  fs.writeFileSync('content/stats.json', JSON.stringify(stats))
}

// ---------- who ruled each capital, sampled from the border snapshots
const borderYears = read('content/border-years.json')
let rulers = read('content/rulers.json')
if (!rulers || process.argv.includes('--rulers')) {
  const near = [[0, 0], ...[0.25, 0.6, 1].flatMap((d) => [[d, 0], [-d, 0], [0, d], [0, -d], [d, d], [-d, -d], [d, -d], [-d, d]])]
  rulers = {}
  for (const y of borderYears) {
    const topo = read(`public/borders/${y}.json`), shapes = toShapes(feature(topo, topo.objects.p).features)
    for (const c of COUNTRIES) {
      const [lat, lon] = capitals[c.cca2] || c.latlng
      let hit
      for (const [dx, dy] of near) { hit = polityAt(shapes, [lon + dx, lat + dy]); if (hit) break }
      const n = hit ? (hit.s && hit.s !== hit.n ? `${hit.n} (${hit.s})` : hit.n) : null
      const list = (rulers[c.cca2] ??= []), last = list.at(-1)
      if (last && last[1] === n) continue
      list.push([y, n])
    }
  }
  fs.writeFileSync('content/rulers.json', JSON.stringify(rulers))
}

// ---------- countries
const legacyByCc = Object.fromEntries(Object.entries(LEGACY_CC).map(([k, v]) => [v, k]))
const nations = Object.fromEntries(w.CHRONO_NATIONS.map((n) => [n.id, n]))
const countries = loadCountries().map(({ cc, tagline, milestones }) => {
  const c = byCc[cc] || fail('country ' + cc)
  milestones.forEach((m, i) => i && m[0] < milestones[i - 1][0] && fail(`${cc} out of order: ${m[1]}`))
  return { cc, n: c.name.common, r: regionOf(c), num: c.ccn3 || null, cap: c.capital[0], ll: c.latlng, area: c.area, langs: Object.values(c.languages || {}).slice(0, 4), tag: tagline, ms: milestones, ...(images['c:' + cc] && { i: 1 }) }
}).sort((a, b) => a.n.localeCompare(b.n))
const deep = Object.fromEntries(countries.map(({ cc }) => {
  const k = legacyByCc[cc], d = w.CHRONO_DEEP_CHRONICLES[k], n = nations[k], im = images['c:' + cc]
  return [cc, { ...stats.countries[cc], rulers: rulers[cc], img: im && { title: im.title, artist: im.artist, license: im.license, licenseUrl: im.licenseUrl, page: im.page },
    ...(d && { overview: n.overview, facts: d.quickFacts, eras: d.eras, pillars: d.pillars, figures: d.figures, life: w.CHRONO_NATION_DAILY_LIFE[k], quiz: w.CHRONO_QUIZZES.nations[k], books: n.books }) }]
}))

// ---------- games and reference
const play = {
  cases: w.CHRONO_CHALLENGES.map((c) => ({ id: c.id, event: resolveId(c.targetEventId), title: c.title, lat: c.coords[1], lon: c.coords[0], year: c.year, level: c.difficulty, clues: c.clues, debrief: c.debrief })),
  journeyQuiz: w.CHRONO_QUIZZES.journeys,
  snapshots: w.CHRONO_COMPARISONS.eraSnapshots, pairs: w.CHRONO_COMPARISONS.nationPresets.map((p) => ({ a: LEGACY_CC[p.left], b: LEGACY_CC[p.right], hook: p.hook })),
  glossary: w.CHRONO_GLOSSARY,
}
const routes = [...ROUTES, ...w.CHRONO_ROUTES.filter((r) => r.id !== 'polynesian-waka-voyages').map((r) => ({ id: r.id, title: r.title, domain: legacyDomain[r.domain] || 'trade', start: r.start, end: r.end, story: r.story, carried: r.carried, paths: [r.waypoints] }))]

// ---------- moving maps
const eventBy = Object.fromEntries(events.map((e) => [e.id, e])), routeIds = new Set(routes.map((r) => r.id)), journeyIds = new Set([...threads, ...journeys].map((j) => j.id))
const shows = SHOWS.map((s) => {
  const points = s.points.map((p) => {
    if (Array.isArray(p)) return p
    const m = p.match(/^([A-Z]{2}):(\d+)$/), c = m && countries.find((c) => c.cc === m[1])
    if (c) return [+m[2], ...c.ll, c.n]
    const e = eventBy[resolveId(p)] || fail(`show ${s.id}: ${p}`)
    return [e.year, e.lat, e.lon, e.title, e.id]
  }).sort((a, b) => a[0] - b[0])
  s.routes.forEach((r) => routeIds.has(r) || fail(`show ${s.id}: route ${r}`))
  const [kind, id] = s.after.split('/'); (kind === 'e' ? ids : journeyIds).has(id) || fail(`show ${s.id}: ${s.after}`)
  return { ...s, points }
})

fs.mkdirSync('src/data', { recursive: true }); fs.rmSync('public/data', { recursive: true, force: true }); fs.mkdirSync('public/data/d', { recursive: true })
const out = (f, d) => { const s = JSON.stringify(d); if (/—/.test(s)) fail('em dash in ' + f); fs.writeFileSync(f, s); console.log(f, (s.length / 1024).toFixed(0) + 'KB') }
out('src/data/core.json', { events: core, eras: ERAS, threads, journeys, countries, routes, shows, borderYears, pop: { years: stats.years, world: stats.world, regions: stats.regions } })
for (let i = 0; i < SHARDS; i++) out(`public/data/d/${i}.json`, Object.fromEntries(Object.entries(details).filter(([id]) => shardOf(id) === i)))
out('public/data/credits.json', Object.entries(details).filter(([, d]) => d.img).map(([id, d]) => [id, d.img.artist, d.img.license, d.img.page])); out('public/data/countries.json', deep); out('public/data/play.json', play)
console.log(`${core.length} events, ${countries.length} countries, ${countries.flatMap((c) => c.ms).length} milestones, ${threads.length + journeys.length} journeys, ${Object.keys(images).length} images`)
