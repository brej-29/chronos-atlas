import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { registerHooks } from 'node:module'
registerHooks({ load: (url, ctx, next) => url.endsWith('.json') ? { format: 'module', shortCircuit: true, source: 'export default ' + fs.readFileSync(new URL(url), 'utf8') } : next(url, ctx),
  resolve: (s, ctx, next) => next(s, s.endsWith('.json') ? { ...ctx, importAttributes: {} } : ctx) })
const { depth, yearAtDepth, formatYear, parseYear, bands, popShare, worldPop } = await import('../src/lib/time.ts')
const { events, threads, journeys, countries, eventById, eras } = await import('../src/lib/data.ts')
const { THEMES, domainColors } = await import('../src/lib/theme.ts')
const { SHARDS } = await import('../src/lib/shard.ts')
const { makeQuestions, topicOf } = await import('../src/lib/quiz.ts')

test('time scale is monotonic and round-trips', () => {
  let last = -1
  for (const y of [2026, 2000, 1991, 1900, 1500, 1000, 1, -500, -3000, -9000, -45000, -300000, -66e6, -4.54e9]) {
    const d = depth(y); assert.ok(d > last, `depth(${y})`); last = d
    assert.ok(Math.abs(depth(yearAtDepth(d)) - d) < 0.004, `round trip ${y}`)
  }
  assert.ok(Math.abs(bands.at(-1).top + bands.at(-1).h - 1) < 1e-9)
  for (let i = 1; i < eras.length; i++) assert.equal(eras[i].start, eras[i - 1].end)
})
test('years read and parse well', () => {
  assert.equal(formatYear(1969), '1969'); assert.equal(formatYear(-44), '44 BCE'); assert.equal(formatYear(80), '80 CE'); assert.equal(formatYear(-66e6), '66 million years ago')
  assert.equal(parseYear('500 BC'), -500); assert.equal(parseYear('1969'), 1969); assert.equal(parseYear('hello'), null); assert.equal(parseYear('9999'), null)
})
test('content is complete and linked', () => {
  for (const e of events) { assert.ok(e.s.length > 30, e.id); assert.ok(Math.abs(e.lat) <= 90 && Math.abs(e.lon) <= 180, e.id) }
  for (const j of [...threads, ...journeys]) for (const s of j.stops) assert.ok(eventById.has(s), `${j.id}: ${s}`)
  assert.equal(countries.length, 197)
  const total = ['americas', 'europe', 'africa', 'mideast', 'southasia', 'eastasia', 'pacific'].reduce((s, r) => s + popShare(r, 1500), 0)
  assert.ok(Math.abs(total - 1) < 1e-6); assert.ok(worldPop(1800) > 9e8 && worldPop(1800) < 1.1e9)
})
test('every pigment theme is readable (WCAG AA)', () => {
  const lum = (h) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
  const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
  const bad = []
  for (const [id, t] of Object.entries(THEMES)) {
    const pairs = { onAccent: [t.onAccent, t.accent], inkBg: [t.ink, t.bg], inkBg2: [t.ink, t.bg2] }
    for (const s of ['surface', 'raise', 'bg']) { pairs['ink/' + s] = [t.ink, t[s]]; pairs['muted/' + s] = [t.muted, t[s]]; pairs['accent/' + s] = [t.accent, t[s]]; if (s !== 'bg') for (const [d, c] of Object.entries(domainColors(t))) pairs[d + '/' + s] = [c, t[s]] }
    for (const [k, [a, b]] of Object.entries(pairs)) if (cr(a, b) < 4.5) bad.push(`${id} ${k} ${cr(a, b).toFixed(2)}`)
  }
  assert.deepEqual(bad, [])
})
test('every story has depth, evidence and an outside source', () => {
  const all = Object.assign({}, ...Array.from({ length: SHARDS }, (_, i) => JSON.parse(fs.readFileSync(`public/data/d/${i}.json`, 'utf8'))))
  const words = (d) => d.story.join(' ').split(/\s+/).length, bad = events.filter((e) => { const d = all[e.id]; return !d || words(d) < 75 || !d.evidence || !d.sources?.length }).map((e) => e.id)
  assert.deepEqual(bad, [])
  assert.deepEqual(countries.filter((c) => !events.some((e) => e.cc === c.cc)).map((c) => c.n), [])
})
test('a quiz link always gives the same sound questions', () => {
  for (const key of ['j.south-freedom', 'c.IN', 'a.bronze']) for (const age of ['a', 'b', 'c']) {
    const { evs } = topicOf(key), qs = makeQuestions(evs, age, 7, 8)
    assert.deepEqual(qs, makeQuestions(evs, age, 7, 8)); assert.ok(qs.length >= 6, key + age)
    for (const q of qs) { assert.ok(q.options.length > 1 && q.options[q.correctIndex], q.question); assert.equal(new Set(q.options).size, q.options.length, q.question) }
  }
  assert.equal(topicOf('j.nothing'), null)
})
