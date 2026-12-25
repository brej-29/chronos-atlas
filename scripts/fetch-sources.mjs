// Finds trustworthy further reading and free archive film for every event. Nothing is typed by hand:
// encyclopedia, museum and UNESCO links come from Wikidata identifiers, papers and institution pages from the article's own references.
import fs from 'node:fs'
import { loadEvents, clean } from './lib.mjs'
import { api } from './wiki-api.mjs'
const T = '.cache/text/'; fs.mkdirSync(T, { recursive: true })
const safe = (t) => T + encodeURIComponent(t).replace(/\*/g, '%2A').slice(0, 180) + '.json'
const chunk = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n))
const events = loadEvents(), extra = fs.readFileSync('content/source-extra.txt', 'utf8').split(/\r?\n/).filter((l) => l && l[0] !== '#').map((l) => l.split('|'))
const titles = [...new Set([...events.map((e) => e.wiki.split('#')[0]), ...extra.filter((x) => x[1][0] === '@').map((x) => x[1].slice(1))])]
for (const b of chunk(titles.filter((t) => !fs.existsSync(safe(t))), 20)) {
  const j = await api('en.wikipedia.org', { titles: b.join('|'), redirects: '1', prop: 'revisions|pageprops', ppprop: 'wikibase_item|disambiguation', rvprop: 'content', rvslots: 'main' }), map = {}
  for (const r of [...(j.query.normalized || []), ...(j.query.redirects || [])]) map[r.from] = r.to
  for (const t of b) { let k = t; for (let i = 0; i < 4 && map[k]; i++) k = map[k]; const p = j.query.pages.find((p) => p.title === k)
    fs.writeFileSync(safe(t), JSON.stringify({ title: k, q: p?.pageprops?.wikibase_item, bad: !p || p.missing || p.pageprops?.disambiguation !== undefined, text: p?.revisions?.[0]?.slots.main.content || '' })) }
}
// links read by hand and turned down stay out; nothing takes their place without being read too
const rejected = new Set(fs.readFileSync('content/source-reject.txt', 'utf8').split(/\r?\n/).filter((l) => l && l[0] !== '#').map((l) => l.split('|').slice(0, 2).join('|')))
const page = Object.fromEntries(titles.map((t) => [t, JSON.parse(fs.readFileSync(safe(t)))]))

const PROPS = { P1417: 'Encyclopaedia Britannica', P757: 'UNESCO World Heritage', P9000: 'World History Encyclopedia', P3123: 'Stanford Encyclopedia of Philosophy', P3021: 'Encyclopaedia Iranica', P4255: 'Banglapedia', P3634: 'The Metropolitan Museum of Art', P1563: 'MacTutor History of Mathematics' }
const wd = (p) => api('www.wikidata.org', { action: 'wbgetentities', ...p })
const wf = '.cache/wikidata.json', claims = fs.existsSync(wf) ? JSON.parse(fs.readFileSync(wf)) : {}
if (!claims.fmt) { const j = await wd({ ids: Object.keys(PROPS).join('|'), props: 'claims' }); claims.fmt = Object.fromEntries(Object.keys(PROPS).map((p) => { const c = j.entities[p].claims.P1630; return [p, (c.find((x) => x.rank === 'preferred') || c[0]).mainsnak.datavalue.value] })) }
for (const b of chunk([...new Set(Object.values(page).map((p) => p.q).filter((q) => q && !claims[q]))], 50)) {
  const j = await wd({ ids: b.join('|'), props: 'claims' })
  for (const q of b) claims[q] = Object.fromEntries(Object.keys(PROPS).map((p) => [p, j.entities[q]?.claims?.[p]?.[0]?.mainsnak.datavalue?.value]).filter((x) => x[1]))
}
fs.writeFileSync(wf, JSON.stringify(claims))

const TRUST = /(^|\.)(unesco\.org|britishmuseum\.org|metmuseum\.org|vam\.ac\.uk|bl\.uk|louvre\.fr|loc\.gov|archives\.gov|nps\.gov|nasa\.gov|noaa\.gov|usgs\.gov|nih\.gov|cdc\.gov|state\.gov|congress\.gov|esa\.int|cern|cern\.ch|home\.cern|who\.int|un\.org|unhcr\.org|ohchr\.org|icrc\.org|worldbank\.org|imf\.org|nobelprize\.org|si\.edu|smithsonianmag\.com|iwm\.org\.uk|nationalarchives\.gov\.uk|parliament\.uk|rmg\.co\.uk|sciencemuseum\.org\.uk|nhm\.ac\.uk|royalsociety\.org|amnh\.org|ushmm\.org|yadvashem\.org|nature\.com|science\.org|pnas\.org|jstor\.org|gutenberg\.org|computerhistory\.org|nationalgallery\.org\.uk|moma\.org|teara\.govt\.nz|nma\.gov\.au|aiatsis\.gov\.au|europeana\.eu|olympics\.com|isro\.gov\.in|asi\.nic\.in|indianculture\.gov\.in|nic\.in|gov\.in|tn\.gov\.in|slavevoyages\.org|icty\.org|irmct\.org|icj-cij\.org|[a-z-]+\.edu|[a-z-]+\.ac\.[a-z]{2}|[a-z-]+\.edu\.[a-z]{2})$/
const NEWS = /(^|\.)(thehindu\.com|frontline\.in|indianexpress\.com|theguardian\.com|bbc\.co\.uk|bbc\.com|nytimes\.com|nationalgeographic\.com|newindianexpress\.com|deccanherald\.com|livemint\.com|aljazeera\.com|reuters\.com|apnews\.com|timesofindia\.indiatimes\.com|economist\.com|washingtonpost\.com|ft\.com|theatlantic\.com|newyorker\.com)$/
const NAMES = { 'unesco.org': 'UNESCO', 'whc.unesco.org': 'UNESCO World Heritage', 'ich.unesco.org': 'UNESCO Living Heritage', 'nature.com': 'Nature', 'science.org': 'Science', 'loc.gov': 'Library of Congress', 'nps.gov': 'US National Park Service', 'nasa.gov': 'NASA', 'si.edu': 'Smithsonian Institution', 'smithsonianmag.com': 'Smithsonian Magazine', 'britishmuseum.org': 'British Museum', 'metmuseum.org': 'The Metropolitan Museum of Art', 'un.org': 'United Nations', 'who.int': 'World Health Organization', 'nobelprize.org': 'The Nobel Prize', 'iwm.org.uk': 'Imperial War Museums', 'bl.uk': 'British Library', 'nationalarchives.gov.uk': 'The National Archives (UK)', 'archives.gov': 'US National Archives', 'ushmm.org': 'US Holocaust Memorial Museum', 'usgs.gov': 'US Geological Survey', 'noaa.gov': 'NOAA', 'nih.gov': 'US National Library of Medicine', 'jstor.org': 'JSTOR' }
const hostName = (h) => { h = h.replace(/^www\d?\./, ''); for (let x = h; x.includes('.'); x = x.slice(x.indexOf('.') + 1)) if (NAMES[x]) return NAMES[x]; return h }
const plain = (s) => clean((s || '').replace(/<!--.*?-->/g, '').replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1').replace(/\{\{(?:lang|transl?|nowrap|not a typo|sic|em|abbr)\|(?:[^{}|]*\|)*([^{}|]*)\}\}/gi, '$1').replace(/\{\{!\}\}/g, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/'{2,}|<[^>]+>|\[https?:\S+ ?|\]/g, '').replace(/&nbsp;/g, ' ').replace(/&ndash;/g, '-').replace(/&amp;/g, '&').replace(/\s+/g, ' ')).replace(/[{}|]/g, '').trim()
const STOP = new Set('the and of in a to for by on at from with its his her history war first'.split(' '))
const words = (s) => new Set(s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter((x) => x.length > 2 && !STOP.has(x)))
const cites = (text) => [...text.matchAll(/\{\{\s*[Cc]ite (journal|book|web|news|magazine|encyclopedia|report)((?:[^{}]|\{\{[^{}]*\}\})*)\}\}/g)].map((m) => {
  const f = {}; for (const x of m[2].replace(/\[\[([^\]|]*)\|/g, '[[$1\u0001').split('|')) { const i = x.indexOf('='); if (i > 0) f[x.slice(0, i).trim().toLowerCase()] = x.slice(i + 1).replace(/\u0001/g, '|').trim() }
  return { type: m[1], title: plain(f.title), doi: (f.doi || '').replace(/<(!--|ref|\/).*$/, '').trim(), url: (f.url || '').split(/\s/)[0], isbn: (f.isbn || '').replace(/[^\dXx]/g, ''), author: plain(f.last || f.last1 || f.author || f.author1 || f.editor || ''), dead: /^(dead|yes)$/.test(f['url-status'] || f.deadurl || ''), year: (f.year || f.date || '').match(/\d{4}/)?.[0], by: plain(f.journal || f.work || f.website || f.publisher), lang: f.language }
})
const out = {}, films = {}
for (const e of events) {
  const p = page[e.wiki.split('#')[0]]; if (!p || p.bad) { console.log('BAD ARTICLE', e.id, e.wiki); continue }
  const ids = (q, about = '') => Object.entries(claims[q] || {}).map(([k, v]) => [about + PROPS[k], claims.fmt[k].replace('$1', v)])
  const list = ids(p.q)
  for (const [, t, u] of extra.filter((x) => x[0] === e.id)) list.push(...(u ? [[t, u]] : ids(page[t.slice(1)].q, t.slice(1) + ', ')))
  const want = words(e.title + ' ' + e.wiki + ' ' + e.place), score = (c) => { let n = 0; for (const w of words(c.title)) if (want.has(w)) n++; return n }
  const seen = new Set(), ok = cites(p.text).filter((c) => c.title.length > 8 && c.title.length < 150 && !c.dead && (!c.lang || /^en/i.test(c.lang))).map((c) => ({ ...c, n: score(c) })).filter((c) => { const k = c.title.toLowerCase(); return c.n > 0 && !seen.has(k) && seen.add(k) }).sort((a, b) => b.n - a.n)
  for (const c of ok.filter((c) => { try { return !c.doi && /^https?:/.test(c.url) && TRUST.test(new URL(c.url).hostname) && !/\.pdf$/i.test(c.url) } catch { return false } }).slice(0, 2)) if (!list.some((x) => x[1] === c.url)) list.push([`${c.title}, ${hostName(new URL(c.url).hostname)}`, c.url])
  for (const c of ok.filter((c) => /^10\.\d{4,}\/\S+$/.test(c.doi) && c.type !== 'news').slice(0, 2)) list.push([[c.title, c.by, c.year].filter(Boolean).join(', '), 'https://doi.org/' + encodeURI(c.doi)])
  const book = ok.filter((c) => c.type === 'book' && /^(97[89]\d{10}|\d{9}[\dXx])$/.test(c.isbn)).slice(0, list.length < 2 ? 2 : 1)
  for (const c of book) list.push([[c.author, c.title, c.by, c.year].filter(Boolean).join(', ') + ' (book)', 'https://openlibrary.org/isbn/' + c.isbn])
  if (list.filter(([, u]) => !rejected.has(e.id + '|' + u)).length < 2) for (const c of ok.filter((c) => { try { return NEWS.test(new URL(c.url).hostname) } catch { return false } }).slice(0, 2)) list.push([[c.title, c.by, c.year].filter(Boolean).join(', '), c.url])
  const got = new Set(), kept = list.filter(([, u]) => !rejected.has(e.id + '|' + u) && !got.has(u) && got.add(u)).map(([t, u]) => [t.replace(/ ?&#124; ?/g, ', '), u.replace(/^http:/, 'https:')])
  if (kept.length) out[e.id] = kept
  const v = [...new Set([...p.text.matchAll(/(?:File:|Image:|=\s*)([^|\]\n=:{}]+\.(?:webm|ogv))/gi)].map((m) => m[1].trim().replace(/_/g, ' ')))]
  if (v.length) films[e.id] = v
}
fs.writeFileSync('content/sources.json', JSON.stringify(out, null, 0).replace(/\],"/g, '],\n"'))
fs.writeFileSync('.cache/films.json', JSON.stringify(films, null, 1))
const n = Object.values(out).map((x) => x.length)
console.log(`${n.length} of ${events.length} events have sources, ${n.reduce((a, b) => a + b, 0)} links. No outside source: ${events.filter((e) => !out[e.id]).map((e) => e.id).join(' ')}`)
console.log(Object.keys(films).length, 'events with film')
