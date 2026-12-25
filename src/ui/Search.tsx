import { useEffect, useMemo, useRef, useState } from 'react'
import { countries, countryName, eras, events, journeys, threads } from '../lib/data'
import { formatYear, parseYear } from '../lib/time'
import { go, set } from '../lib/store'
import { DomainIcon, Flag } from './bits'
import { CircleHelp } from 'lucide-react'

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export function Search({ open, close }: { open: boolean; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null), [q, setQ] = useState(''), [at, setAt] = useState(0)
  useEffect(() => { if (open) { ref.current?.showModal(); setQ('') } else ref.current?.close() }, [open])
  const hits = useMemo(() => {
    const t = fold(q.trim()); if (!t) return []
    const score = (s: string) => { const f = fold(s), i = f.indexOf(t); return i < 0 ? 0 : i === 0 ? 4 : f[i - 1] === ' ' ? 3 : 1 }
    const out: { k: string; s: number; icon: React.ReactNode; title: string; sub: string; run: () => void }[] = []
    const y = parseYear(q)
    if (y !== null) out.push({ k: 'y', s: 9, icon: <DomainIcon d="nature" />, title: `Go to ${formatYear(y)}`, sub: 'See the whole world in this year', run: () => { go(''); set({ year: y, playing: false }) } })
    for (const e of eras) if (score(e.name)) out.push({ k: e.id, s: 5, icon: <DomainIcon d="nature" />, title: e.name, sub: e.blurb, run: () => { go(''); set({ year: e.id === 'deep' ? e.start : Math.round((e.start + e.end) / 2) }) } })
    for (const c of countries) { const s = score(c.n) * 2 + score(c.cap); if (s) out.push({ k: c.cc, s: s + 1, icon: <Flag cc={c.cc} />, title: c.n, sub: c.tag, run: () => go(`c/${c.cc}`) }) }
    for (const j of [...threads, ...journeys]) { const s = score(j.title) + score(j.question) / 2; if (s) out.push({ k: j.id, s: s + 1.5, icon: <DomainIcon d={j.domain} />, title: j.title, sub: `Journey with ${j.stops.length} stops`, run: () => go(`j/${j.id}/0`) }) }
    for (const e of events) { const s = score(e.t) * 2 + score(e.p) + score(countryName(e.cc)) * 0.5 + (fold(e.s).includes(t) ? 0.8 : 0); if (s) out.push({ k: e.id, s, icon: <DomainIcon d={e.d} />, title: e.t, sub: `${formatYear(e.y, e.a)}, ${e.p}`, run: () => go(`e/${e.id}`) }) }
    const best = out.sort((a, b) => b.s - a.s).slice(0, 24), last = { k: 'ask', s: 0, icon: <CircleHelp size={20} />, title: `Ask: ${q.trim()}`, sub: 'Look for an answer', run: () => go(`ask/q/${encodeURIComponent(q.trim())}`) }
    return t.length < 3 ? best : /\?$|^(who|what|when|where|why|how|did|was|were|is|are|can|do|does) /.test(t) || !best.length ? [last, ...best] : [...best, last]
  }, [q])
  useEffect(() => setAt(0), [q])
  const run = (i: number) => { hits[i]?.run(); close() }
  return (
    <dialog ref={ref} className="search" onClose={close} onClick={(e) => e.target === ref.current && close()} aria-label="Search">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a person, place, idea or year" role="combobox" aria-expanded={hits.length > 0} aria-controls="hits" aria-activedescendant={hits[at] ? `hit-${at}` : undefined} autoComplete="off"
        onKeyDown={(e) => { if (e.key === 'ArrowDown') { setAt(Math.min(at + 1, hits.length - 1)); e.preventDefault() } else if (e.key === 'ArrowUp') { setAt(Math.max(at - 1, 0)); e.preventDefault() } else if (e.key === 'Enter') run(at) }} />
      <ul id="hits" role="listbox">{hits.map((h, i) => <li key={h.k} id={`hit-${i}`} role="option" aria-selected={i === at} ref={(el) => { if (i === at) el?.scrollIntoView({ block: 'nearest' }) }} onPointerMove={() => setAt(i)} onClick={() => run(i)}>{h.icon}<span><strong>{h.title}</strong><small>{h.sub}</small></span></li>)}</ul>
      {!q && <p className="hint">Try: Mongol, Kenya, 1969, 500 BCE, or a question such as “Who built the pyramids?”</p>}
    </dialog>
  )
}
