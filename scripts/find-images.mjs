// Finds a free picture for each subject in content/image-articles.txt (id|article;fallback article, or id|File:exact name).
import fs from 'node:fs'
import { api } from './wiki-api.mjs'
const imf = '.cache/wiki/images.json', info = JSON.parse(fs.readFileSync(imf)), strip = (s) => (s || '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ').trim()
const rows = fs.readFileSync('content/image-articles.txt', 'utf8').trim().split(/\r?\n/).map((l) => { const [k, a] = l.split('|'); return [k, a.startsWith('File:') ? [a] : a.split(';')] })
const all = rows.flatMap((r) => r[1]), lead = Object.fromEntries(all.filter((t) => t.startsWith('File:')).map((t) => [t, t.slice(5)]))
const titles = [...new Set(all.filter((t) => !t.startsWith('File:')))]
for (let i = 0; i < titles.length; i += 50) {
  const b = titles.slice(i, i + 50), j = await api('en.wikipedia.org', { titles: b.join('|'), redirects: '1', prop: 'pageimages', piprop: 'name', pilicense: 'free', pilimit: '50' }), map = {}
  for (const r of [...(j.query.normalized || []), ...(j.query.redirects || [])]) map[r.from] = r.to
  for (const t of b) { let k = t; for (let n = 0; n < 4 && map[k]; n++) k = map[k]; lead[t] = j.query.pages.find((p) => p.title === k)?.pageimage?.replace(/_/g, ' ') }
}
const need = [...new Set(Object.values(lead).filter(Boolean))].filter((f) => !info[f])
for (let i = 0; i < need.length; i += 50) {
  const j = await api('commons.wikimedia.org', { titles: need.slice(i, i + 50).map((f) => 'File:' + f).join('|'), prop: 'imageinfo', iiprop: 'url|extmetadata|size|mime', iiurlwidth: '960', iiextmetadatafilter: 'LicenseShortName|Artist|LicenseUrl' })
  for (const p of j.query.pages) { const x = p.imageinfo?.[0]; if (x) info[p.title.replace(/^File:/, '')] = { url: x.thumburl || x.url, page: x.descriptionurl, w: x.width, h: x.height, mime: x.mime, license: strip(x.extmetadata?.LicenseShortName?.value), licenseUrl: x.extmetadata?.LicenseUrl?.value, artist: strip(x.extmetadata?.Artist?.value).slice(0, 90) } }
}
fs.writeFileSync(imf, JSON.stringify(info))
const over = {}, none = []
for (const [k, a] of rows) { const f = a.map((t) => lead[t]).find((f) => f && info[f] && !/svg|gif/.test(info[f].mime)); if (f) over[k] = f; else none.push(k + ' (' + a.map((t) => lead[t]).join(', ') + ')') }
fs.writeFileSync('content/image-overrides.json', JSON.stringify(over, null, 1))
console.log(Object.keys(over).length, 'chosen. None for:', none.join(' | '))
