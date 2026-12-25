// Finds dead links in content/sources.json. Usage: node scripts/check-links.mjs doi | isbn | web <part> <parts>
// The result goes to .cache/links-<name>.json. A page that refuses robots (403, 429) or is slow is not called dead.
import fs from 'node:fs'
const [kind, part = 0, parts = 1] = process.argv.slice(2), src = JSON.parse(fs.readFileSync('content/sources.json')), links = Object.entries(src).flatMap(([id, l]) => l.map(([t, u]) => ({ id, t, u })))
const kindOf = (u) => (u.includes('doi.org/') ? 'doi' : u.includes('openlibrary.org/isbn') ? 'isbn' : 'web')
const urls = [...new Set(links.map((l) => l.u).filter((u) => kindOf(u) === kind))], host = (u) => new URL(u).hostname, hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
const todo = kind === 'web' ? urls.filter((u) => hash(host(u)) % +parts === +part) : urls, state = {}
const get = (u, ms = 8000) => fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(ms), headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } })
const pool = async (list, n, f) => { const q = [...list]; await Promise.all(Array.from({ length: n }, async () => { while (q.length) await f(q.shift()) })) }
if (kind === 'doi') await pool(todo, 12, async (u) => { try { const r = await (await get('https://doi.org/api/handles/' + encodeURIComponent(decodeURIComponent(u.split('doi.org/')[1])).replace(/%2F/g, '/'))).json(); state[u] = r.responseCode === 1 ? 'ok' : 'dead ' + r.responseCode } catch (e) { state[u] = '? ' + e.name } })
else if (kind === 'isbn') await pool(Array.from({ length: Math.ceil(todo.length / 60) }, (_, i) => todo.slice(i * 60, i * 60 + 60)), 3, async (b) => { try { const r = await (await get('https://openlibrary.org/api/books?format=json&jscmd=data&bibkeys=' + b.map((u) => 'ISBN:' + u.split('/isbn/')[1]).join(','), 25000)).json(); for (const u of b) { const x = r['ISBN:' + u.split('/isbn/')[1]]; state[u] = x ? 'ok ' + x.title : 'dead no record' } } catch (e) { for (const u of b) state[u] = '? ' + e.name } })
else {
  // one page at a time for each host
  const by = Map.groupBy(todo, host)
  await pool([...by.values()].sort((a, b) => b.length - a.length), 40, async (list) => { let no = 0; for (const u of list) { if (no > 2) { state[u] = '? host refuses'; continue }
    try { const r = await get(u), end = new URL(r.url), was = new URL(u); await r.body?.cancel(); state[u] = r.status === 404 || r.status === 410 ? 'dead ' + r.status : end.pathname === '/' && was.pathname !== '/' ? 'dead goes to the front page' : r.ok ? 'ok' : '? ' + r.status; if (r.status === 403 || r.status === 429) no++ }
    catch (e) { const c = e.cause?.code || e.name; state[u] = c === 'ENOTFOUND' ? 'dead no such host' : '? ' + c; no++ } } })
}
const name = kind + (kind === 'web' ? part : ''), n = (p) => Object.values(state).filter((s) => s.startsWith(p)).length
fs.mkdirSync('.cache', { recursive: true }); fs.writeFileSync(`.cache/links-${name}.json`, JSON.stringify(state, null, 1)); console.log(name, `${todo.length} checked, ${n('ok')} fine, ${n('dead')} dead, ${n('?')} unclear`)
