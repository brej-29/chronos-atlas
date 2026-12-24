import { memo, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { DOMAINS, REGIONS, REGION_IDS, countries, countryName, events, type Domain, type Ev, type Milestone, type Region } from '../lib/data'
import { eraAt, formatYear, people, popShare, worldPop } from '../lib/time'
import { THEMES } from '../lib/theme'
import { get, go, set, useStore } from '../lib/store'
import { DomainIcon, Flag, Pic } from '../ui/bits'

const span = (a: number, b: number, s: number) => Array.from({ length: Math.round((b - a) / s) }, (_, i) => a + i * s)
const CUTS = [-4540000000, -540000000, -66000000, -3300000, -300000, -50000, -20000, -10000, -7000, -5000, -4000, -3300, -2800, -2300, -1800, -1400, -1100, ...span(-900, 500, 200), ...span(500, 1400, 100), ...span(1400, 1800, 50), ...span(1800, 1900, 25), ...span(1900, 2020, 10), 2020, 2027]
type Cell = { ev: Ev[]; ms: { cc: string; m: Milestone }[] }
const ROWS = CUTS.slice(0, -1).map((from, i) => ({ from, to: CUTS[i + 1] }))
const idx = (y: number) => { let i = 0; while (i < ROWS.length - 1 && y >= ROWS[i].to) i++; return i }

/** A wall chart. Read across to see one moment, or down to follow one region. */
export default function Wall() {
  const domains = useStore((s) => s.domains), ref = useRef<HTMLDivElement>(null)
  const cells = useMemo(() => {
    const g = ROWS.map(() => Object.fromEntries(REGION_IDS.map((r) => [r, { ev: [], ms: [] }])) as unknown as Record<Region, Cell>)
    for (const e of events) if (domains.includes(e.d)) g[idx(e.y)][e.r].ev.push(e)
    for (const c of countries) for (const m of c.ms) { const cell = g[idx(m[0])][c.r]; if (!cell.ev.some((e) => e.cc === c.cc && Math.abs(e.y - m[0]) <= (e.y < 0 ? 100 : 2))) cell.ms.push({ cc: c.cc, m }) }
    return g
  }, [domains])
  // scrolling through the chart carries the rest of the app through time
  useEffect(() => {
    const root = ref.current!, target = root.querySelector(`[data-i="${idx(get().year)}"]`)
    if (target) root.scrollTop = (target as HTMLElement).offsetTop - 70
    let raf = 0
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const y = root.scrollTop + root.clientHeight * 0.4, row = [...root.querySelectorAll<HTMLElement>('.wrow')].findLast((r) => r.offsetTop <= y)
      if (row) { const { from, to } = ROWS[+row.dataset.i!]; const cur = get().year; if (cur < from || cur >= to) set({ year: from === -4540000000 ? from : from || 1, playing: false }) }
    }) }
    root.addEventListener('scroll', on, { passive: true }); return () => root.removeEventListener('scroll', on)
  }, [])
  return (
    <div className="wall">
      <div className="wtop">
        <div><h1>The whole world, side by side</h1><p>Read across a row to see one moment everywhere. The coloured band shows each region's share of all the people alive.</p></div>
        <div className="chips" role="group" aria-label="Kinds of events">{(Object.keys(DOMAINS) as Domain[]).map((d) => <button key={d} type="button" aria-pressed={domains.includes(d)} onClick={() => { const n = domains.length === 6 ? [d] : domains.includes(d) ? domains.filter((x) => x !== d) : [...domains, d]; set({ domains: n.length ? n : (Object.keys(DOMAINS) as Domain[]) }) }}><DomainIcon d={d} size={16} /><span>{DOMAINS[d]}</span></button>)}</div>
      </div>
      <div className="wgrid" ref={ref} tabIndex={0} role="region" aria-label="World chart">
        <div className="whead"><span />{REGION_IDS.map((r) => <b key={r}>{REGIONS[r]}</b>)}</div>
        {ROWS.map((row, i) => <Row key={row.from} i={i} from={row.from} to={row.to} cells={cells[i]} />)}
      </div>
    </div>
  )
}
const Row = memo(function Row({ i, from, to, cells }: { i: number; from: number; to: number; cells: Record<Region, Cell> }) {
  const era = eraAt(from), c = THEMES[era.id].core, p = worldPop(from), first = era.start === from || i === 0 || eraAt(ROWS[i - 1].from) !== era
  return (
    <div className="wrow" data-i={i} data-first={first || undefined} style={{ '--band': c[0], '--band2': c[1] } as CSSProperties}>
      <div className="wyear"><div>{first && <em>{era.name}</em>}<b>{formatYear(from)}</b><small>to {to > 2026 ? 'today' : formatYear(to)}</small>{p && <small>{people(p)} people</small>}</div></div>
      {REGION_IDS.map((r) => {
        const a = popShare(r, from), b = popShare(r, Math.min(to, 2023)), w = (x: number | null) => 50 * Math.min(1, (x ?? 0) / 0.45)
        return <CellView key={r} cell={cells[r]} clip={a !== null && b !== null ? `polygon(${50 - w(a)}% 0, ${50 + w(a)}% 0, ${50 + w(b)}% 100%, ${50 - w(b)}% 100%)` : undefined} />
      })}
    </div>
  )
})
function CellView({ cell, clip }: { cell: Cell; clip?: string }) {
  const [all, setAll] = useState(false), ne = 3, n = cell.ev.length ? 2 : 4, evs = all ? cell.ev : cell.ev.slice(0, ne), ms = all ? cell.ms : cell.ms.slice(0, n), more = Math.max(0, cell.ev.length - ne) + Math.max(0, cell.ms.length - n)
  return (
    <div className="wcell">
      {clip && <i style={{ clipPath: clip }} />}
      {evs.map((e) => <button key={e.id} type="button" className="wev" onClick={() => go(`e/${e.id}`)}><Pic ev={e} thumb /><span><small>{formatYear(e.y, e.a)}, {countryName(e.cc)}</small>{e.t}</span></button>)}
      {ms.map(({ cc, m }) => <a key={cc + m[0] + m[1]} className="wms" href={`#/c/${cc}`}><Flag cc={cc} size={16} /><span><small>{formatYear(m[0], m[2])}</small> {m[1]}</span></a>)}
      {more > 0 && <button type="button" className="link" onClick={() => setAll(!all)}>{all ? 'Show fewer' : `${more} more`}</button>}
    </div>
  )
}
