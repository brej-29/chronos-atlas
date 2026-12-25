// Looks up each film in content/films.txt on Commons: a small stream, a still, the length and the credit.
import fs from 'node:fs'
import { loadEvents, clean } from './lib.mjs'
import { api } from './wiki-api.mjs'
const ids = new Set(loadEvents().map((e) => e.id)), out = {}
const strip = (s) => clean((s || '').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ')).replace(/^Unknown author.*/, '').slice(0, 90)
const rows = fs.readFileSync('content/films.txt', 'utf8').split(/\r?\n/).filter((l) => l && l[0] !== '#').map((l) => l.split('|'))
for (let i = 0; i < rows.length; i += 25) {
  const b = rows.slice(i, i + 25), j = await api('commons.wikimedia.org', { titles: b.map((r) => 'File:' + r[1]).join('|'), prop: 'videoinfo', viprop: 'url|size|mime|derivatives|extmetadata', viurlwidth: '640', viextmetadatafilter: 'LicenseShortName|Artist|LicenseUrl' })
  for (const [id, file, text] of b) {
    const v = j.query.pages.find((p) => p.title === 'File:' + file)?.videoinfo?.[0]
    if (!ids.has(id) || !v) { console.log('SKIP', id, file); continue }
    // Safari cannot play every WebM, so keep the 480p VP9 stream first and the original as a second choice
    const d = (v.derivatives || []).filter((x) => /webm/.test(x.type) && x.height && x.height <= 480 && !/audio/.test(x.type)).sort((a, b) => b.height - a.height || /vp9/.test(b.transcodekey) - /vp9/.test(a.transcodekey))[0]
    out[id] = { src: ((d || v).src || v.url).split('?utm')[0], poster: v.thumburl.split('?utm')[0], secs: Math.round(v.duration), text, by: strip(v.extmetadata?.Artist?.value), license: strip(v.extmetadata?.LicenseShortName?.value), page: v.descriptionurl }
  }
}
fs.writeFileSync('content/films.json', JSON.stringify(out, null, 1))
for (const [k, v] of Object.entries(out)) console.log(k, v.secs + 's', v.license, '|', v.by, '|', v.src.split('/').pop().slice(-40))
// The stills are kept here, so that a page contacts Wikimedia only when somebody presses play.
const { default: sharp } = await import('sharp')
for (const [id, v] of Object.entries(out)) {
  const file = `public/img/film-${id}.webp`; if (fs.existsSync(file)) continue
  const r = await fetch(v.poster, { headers: { 'user-agent': 'chronos-atlas-build/2.0' } })
  if (r.ok) await sharp(Buffer.from(await r.arrayBuffer())).resize(720).webp({ quality: 68 }).toFile(file); else console.log('NO STILL', id, r.status)
  await new Promise((f) => setTimeout(f, 700))
}
