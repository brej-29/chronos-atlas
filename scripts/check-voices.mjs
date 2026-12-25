// Compares every quotation in content/voices.txt with the page it links to. Run after changing that file.
import { loadVoices } from './lib.mjs'
const plain = (t) => t.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&(rsquo|lsquo);/g, "'").replace(/&nbsp;/g, ' ').replace(/&[lr]dquo;|&quot;/g, '"').replace(/&amp;/g, '&').replace(/[‘’]/g, "'").replace(/\s+/g, ' ')
const one = async ([id, v], again = 2) => {
  try {
    const r = await fetch(v.link, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(50000) }); if (!r.ok) throw r.status
    const page = plain(await r.text()), miss = v.raw.split(' ... ').filter((p) => !page.includes(plain(p)))
    return miss.length ? `${id}: not on the page: ${miss.join(' / ')}` : ''
  } catch (e) { return again ? one([id, v], again - 1) : `${id}: could not load ${v.link} (${e})` }
}
const all = Object.entries(loadVoices()), bad = (await Promise.all(all.map((x) => one(x)))).filter(Boolean)
console.log(bad.join('\n') || 'no problems', `\n${all.length - bad.length} of ${all.length} quotations match their source`)
process.exit(bad.length ? 1 : 0)
