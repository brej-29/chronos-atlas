import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { registerHooks } from 'node:module'
registerHooks({ load: (url, ctx, next) => url.endsWith('.json') ? { format: 'module', shortCircuit: true, source: 'export default ' + fs.readFileSync(new URL(url), 'utf8') } : next(url, ctx),
  resolve: (s, ctx, next) => next(s, s.endsWith('.json') ? { ...ctx, importAttributes: {} } : ctx) })
const { depth, yearAtDepth, formatYear, parseYear, sameTime, bands, popShare, worldPop, people } = await import('../src/lib/time.ts')
const { events, threads, journeys, countries, eventById, eras } = await import('../src/lib/data.ts')
const { THEMES, domainColors } = await import('../src/lib/theme.ts')
const { ask, buildIndex } = await import('../src/lib/ask.ts')
const { SHARDS } = await import('../src/lib/shard.ts')
const { makeQuestions, placed, topicOf } = await import('../src/lib/quiz.ts')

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
  assert.equal(formatYear(1969), '1969'); assert.equal(formatYear(-44), '44 BCE'); assert.equal(formatYear(80), '80 CE'); assert.equal(formatYear(-66e6), '66 million years ago'); assert.equal(formatYear(eventById.get('dinosaurs-rise').y), '230 million years ago'); assert.equal(people(100e6), '100 million'); assert.equal(people(8e9), '8 billion')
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
  for (const key of ['j.south-freedom', 'c.IN', 'a.bronze', 's.moon-forms.earth-forms.apollo-11.chandrayaan', 's.world-war-2.great-depression.eniac.hiroshima']) for (const age of ['a', 'b', 'c']) {
    const { evs } = topicOf(key), qs = makeQuestions(evs, age, 7, 8)
    assert.deepEqual(qs, makeQuestions(evs, age, 7, 8)); assert.ok(qs.length >= 6, key + age)
    for (const q of qs) { assert.ok(q.options.length > 1 && q.options[q.correctIndex], q.question); assert.equal(new Set(q.options).size, q.options.length, q.question) }
  }
  assert.equal(topicOf('j.nothing'), null)
})
const learn = JSON.parse(fs.readFileSync('public/data/lessons.json', 'utf8')), play = JSON.parse(fs.readFileSync('public/data/play.json', 'utf8'))
test('nobody is asked for the one country of a world event', () => {
  for (const id of ['world-war-2', 'apollo-11', 'chandrayaan', 'covid']) assert.ok(!placed(eventById.get(id)), id)
  for (let seed = 1; seed < 60; seed++) for (const q of makeQuestions(topicOf('s.moon-forms.earth-forms.apollo-11.chandrayaan.world-war-2.hiroshima.eniac').evs, 'c', seed, 8)) assert.ok(!/In which country today/.test(q.question) || placed(q.ev), q.question)
})
test('every journey has a lesson, and the right answer cannot be guessed from its length', () => {
  for (const j of [...threads, ...journeys]) assert.ok(learn.lessons[j.id], j.id)
  const all = Object.values(learn.bank), long = all.filter((q) => q.options.every((o, i) => i === q.correctIndex || o.length < q.options[q.correctIndex].length)).length
  assert.ok(long / all.length < 0.4, `${long} of ${all.length} right answers are the longest`)
  for (const q of all) { assert.equal(q.options.length, 3, q.question); assert.equal(new Set(q.options).size, 3, q.question) }
})
test('stories for older readers stay out of quizzes for younger ones', () => {
  for (const u of learn.units) { assert.ok(u.keys.some((k) => topicOf(k)), u.title); for (const k of u.keys) for (const e of topicOf(k, 'a')?.evs ?? []) assert.ok((e.m ?? 7) <= 7, e.id) }
  assert.equal(eventById.get('holocaust').m, 14)
})
test('questions find their answer, also with a spelling mistake', () => {
  const ix = buildIndex(learn.faq, play.glossary), first = (q) => { const r = ask(q, ix); return r.answers[0]?.q ?? r.terms[0]?.term ?? r.stories[0]?.t ?? '' }
  for (const [q, want] of [['why did rome fall', 'Roman Empire'], ['did aliens build the pyramids', 'pyramids'], ['dinosors', 'dinosaur'], ['black deth', 'Black Death'], ['who was velu nachiyar', 'Velu Nachiyar'], ['what did gandhi do in madurai', 'Madurai'], ['why did ww2 start', 'Second World War'], ['what is a samurai', 'Samurai']]) assert.match(first(q), new RegExp(want), q)
  for (const q of ['how to bake a cake', 'the of and', '']) assert.equal(first(q), '', q)
})
test('every story has two secure links, and nothing from the rejected list', () => {
  const src = JSON.parse(fs.readFileSync('content/sources.json', 'utf8')), no = new Set(fs.readFileSync('content/source-reject.txt', 'utf8').split(/\r?\n/).map((l) => l.split('|').slice(0, 2).join('|')))
  for (const e of events) { const l = src[e.id] ?? []; assert.ok(l.length > 1, e.id); for (const [t, u] of l) { assert.ok(u.startsWith('https://'), u); assert.ok(!no.has(e.id + '|' + u), e.id + ' ' + u); assert.ok(t.length > 4, u) } }
})
test('only stories from about the same time are shown side by side', () => {
  assert.ok(!sameTime(-4540000000, -539000000)); assert.ok(sameTime(1945, 1947)); assert.ok(!sameTime(1500, 1700)); assert.ok(sameTime(-500, -450))
})
