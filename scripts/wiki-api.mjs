// One polite client for the Wikipedia and Commons APIs.
const UA = { headers: { 'User-Agent': 'history-atlas-builder/2.0 (open source educational project)' } }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
export async function api(host, params) {
  const url = `https://${host}/w/api.php?` + new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params })
  for (let i = 0; i < 8; i++) {
    const r = await Promise.race([fetch(url, UA).catch(() => null), sleep(15000).then(() => null)])
    if (r?.ok) { const j = await r.json(); if (!j.error) return j; console.log(j.error.code) }
    else console.log('HTTP', r?.status, r?.headers.get('retry-after'))
    await sleep(Math.max(3000 * (i + 1), 1000 * (r?.headers.get('retry-after') || 0)))
  }
  throw new Error('API failed ' + url.slice(0, 200))
}
