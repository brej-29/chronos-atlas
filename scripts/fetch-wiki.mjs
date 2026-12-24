// Fetches article text (for date checks) and free lead images with credits. Results are cached in .cache/.
import fs from 'node:fs'
import { loadEvents, loadCountries, COUNTRIES } from './lib.mjs'
import { api } from './wiki-api.mjs'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n))
fs.mkdirSync('.cache/wiki', { recursive: true })
const events = loadEvents(), countries = loadCountries()
const name = Object.fromEntries(COUNTRIES.map((c) => [c.cca2, c.name.common]))
const landmarks = Object.fromEntries(fs.readFileSync('content/landmarks.txt', 'utf8').trim().split('|').map((x) => { const i = x.indexOf(':'); return [x.slice(0, i), x.slice(i + 1)] }))
for (const c of countries) if (!landmarks[c.cc]) console.log('no landmark', c.cc)
const over = JSON.parse(fs.existsSync('content/image-overrides.json') ? fs.readFileSync('content/image-overrides.json') : '{}')
const titles = [...new Set([...events.map((e) => e.wiki), ...Object.values(landmarks), ...countries.flatMap((c) => [name[c.cc], 'History of ' + name[c.cc]])])]
const file = '.cache/wiki/pages.json'
const pages = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file)) : {}
const todo = titles.filter((t) => !(t in pages))
console.log(titles.length, 'titles,', todo.length, 'to fetch')
const batches = chunk(todo, 20)
await Promise.all([0].map(async () => {
  while (batches.length) {
    const b = batches.shift()
    const [j, t] = [await api('en.wikipedia.org', { titles: b.join('|'), redirects: '1', prop: 'pageimages', piprop: 'name', pilicense: 'free', pilimit: '50' }),
      await api('en.wikipedia.org', { titles: b.join('|'), redirects: '1', prop: 'revisions', rvprop: 'content', rvslots: 'main' })]
    const map = {}
    for (const r of [...(j.query.normalized || []), ...(j.query.redirects || [])]) map[r.from] = r.to
    const text = Object.fromEntries(t.query.pages.map((p) => [p.title, p.revisions?.[0]?.slots?.main?.content || '']))
    for (const x of b) {
      let k = x; for (let i = 0; i < 4 && map[k]; i++) k = map[k]
      const p = j.query.pages.find((q) => q.title === k)
      const body = text[k] || ''
      // keep only the numbers for date checks, not the article text
      pages[x] = p && !p.missing ? { title: k, image: p.pageimage || null, disambig: /\{\{(disambig|hndis|geodis)/i.test(body), nums: [...new Set(body.match(/\d[\d,.]*/g) || [])].map((s) => s.replace(/[,.]+$/, '').replace(/,/g, '')) } : { missing: true }
    }
    fs.writeFileSync(file, JSON.stringify(pages))
    await sleep(400)
  }
}))
fs.writeFileSync(file, JSON.stringify(pages))
const want = {}
for (const e of events) want['e:' + e.id] = over[e.id] ?? pages[e.wiki].image
for (const c of countries) want['c:' + c.cc] = over['c:' + c.cc] ?? pages[landmarks[c.cc]]?.image
fs.writeFileSync('.cache/wiki/want.json', JSON.stringify(want))
const imf = '.cache/wiki/images.json'
const info = fs.existsSync(imf) ? JSON.parse(fs.readFileSync(imf)) : {}
const need = [...new Set(Object.values(want).filter(Boolean))].map((f) => f.replace(/_/g, ' ')).filter((f) => !info[f])
for (const b of chunk(need, 40)) {
  const j = await api('commons.wikimedia.org', { titles: b.map((f) => 'File:' + f).join('|'), prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime', iiurlwidth: '960', iiextmetadatafilter: 'LicenseShortName|Artist|LicenseUrl' })
  const map = Object.fromEntries((j.query.normalized || []).map((n) => [n.to, n.from]))
  for (const p of j.query.pages) {
    const f = (map[p.title] || p.title).replace(/^File:/, ''), i = p.imageinfo?.[0]
    if (!i) { info[f] = { missing: true }; continue }
    const strip = (s) => (s || '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim()
    info[f] = { url: i.thumburl || i.url, page: i.descriptionurl, w: i.width, h: i.height, mime: i.mime, license: strip(i.extmetadata?.LicenseShortName?.value), licenseUrl: i.extmetadata?.LicenseUrl?.value, artist: strip(i.extmetadata?.Artist?.value).slice(0, 90) }
  }
}
fs.writeFileSync(imf, JSON.stringify(info))
const bad = (k) => { const f = want[k]?.replace(/_/g, ' '); return !f ? 'none' : info[f]?.missing ? 'not on commons' : /svg|gif/.test(info[f]?.mime) ? 'svg ' + f : null }
console.log('ARTICLE MISSING:', events.filter((e) => pages[e.wiki].missing || pages[e.wiki].disambig).map((e) => e.id + '=' + e.wiki).join(' | '))
console.log('NO IMAGE:', Object.keys(want).filter((k) => bad(k)).map((k) => k + ' (' + bad(k) + ')').join(' | '))
