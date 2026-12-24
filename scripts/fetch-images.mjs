// Downloads each chosen picture once, then writes the app's webp files and content/images.json with credits.
import fs from 'node:fs'
import sharp from 'sharp'
const UA = { headers: { 'User-Agent': 'history-atlas-builder/2.0 (open source educational project)' } }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const want = JSON.parse(fs.readFileSync('.cache/wiki/want.json')), info = JSON.parse(fs.readFileSync('.cache/wiki/images.json'))
const over = JSON.parse(fs.existsSync('content/image-overrides.json') ? fs.readFileSync('content/image-overrides.json') : '{}')
for (const [k, f] of Object.entries(over)) want[k.startsWith('c:') ? k : 'e:' + k] = f
for (const d of ['.cache/img', 'public/img', 'public/thumb']) fs.mkdirSync(d, { recursive: true })
const out = {}, failed = []
const get = async (url) => {
  for (let i = 0; i < 6; i++) {
    const res = await Promise.race([
      fetch(url, UA).then(async (r) => (r.ok ? { body: Buffer.from(await r.arrayBuffer()) } : { status: r.status, wait: +r.headers.get('retry-after') || 2 })).catch(() => null),
      sleep(15000).then(() => null),
    ])
    if (res?.body) return res.body
    if (res && res.status !== 429 && res.status < 500) return null
    // full-size originals are strictly limited, their 500px thumbnails are not
    if (res?.wait > 30 && !url.includes('/thumb/')) { const m = url.split('?')[0].match(/commons\/(\w\/\w\w)\/(.+)$/); url = `https://thumb.wikimedia.org/wikipedia/commons/thumb/${m[1]}/${m[2]}/500px-${m[2]}`; continue }
    await sleep(1000 * Math.min(30, (res?.wait ?? 1) + i * 2))
  }
  return null
}
let n = 0
const one = async ([k, raw]) => {
  const f = raw?.replace(/_/g, ' '), i = f && info[f], chosen = k.replace(/^e:/, '') in over
  if (!i || i.missing || (!chosen && /svg|gif/.test(i.mime))) return
  const id = k.replace(/^e:/, ''), name = id.replace(':', '-'), raws = `.cache/img/${f.replace(/[^\w.-]/g, '_').slice(0, 120)}`
  try {
    if (!fs.existsSync(raws)) { const b = await get(i.url); if (!b) { failed.push(k); return } fs.writeFileSync(raws, b); await sleep(250) }
    const stamp = `public/img/${name}.webp`
    if (!fs.existsSync(stamp) || fs.statSync(stamp).mtimeMs < fs.statSync(raws).mtimeMs || chosen) {
      const s = sharp(raws, { limitInputPixels: false }).rotate().flatten({ background: '#fff' })
      await s.clone().resize({ width: 960, height: 1100, fit: 'inside', withoutEnlargement: true }).webp({ quality: 74 }).toFile(stamp)
      if (k.startsWith('e:')) await s.clone().resize(144, 144, { fit: 'cover', position: 'attention' }).webp({ quality: 72 }).toFile(`public/thumb/${name}.webp`)
    }
    out[id] = { file: f, title: f.replace(/\.\w+$/, ''), artist: i.artist, license: i.license, licenseUrl: i.licenseUrl, page: i.page }
  } catch (e) { failed.push(k + ' ' + e.message) }
  if (++n % 100 === 0) console.log(n)
}
// the same file can serve two subjects, so each worker takes a file with all its uses
const groups = Object.values(Object.groupBy(Object.entries(want), ([, f]) => f ?? '')).sort((a, b) => Number(/\/thumb\//.test(info[b[0][1]?.replace(/_/g, ' ')]?.url)) - Number(/\/thumb\//.test(info[a[0][1]?.replace(/_/g, ' ')]?.url)))
await Promise.all([1, 2, 3, 4].map(async () => { while (groups.length) for (const x of groups.shift()) await one(x) }))
fs.writeFileSync('content/images.json', JSON.stringify(out))

console.log('done', Object.keys(out).length, 'failed', failed.join(' | '))
process.exit()
