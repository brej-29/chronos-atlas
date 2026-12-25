import { useMemo } from 'react'
import { X } from 'lucide-react'
import { REGIONS, REGION_IDS, countries, countryName, events, type Ev, type Milestone, type Region } from '../lib/data'
import { depth, formatYear, people, popShare, worldPop } from '../lib/time'
import { go, useStore } from '../lib/store'
import { Flag, Pic } from '../ui/bits'

type M = { cc: string; m: Milestone; d: number }
const byRegion = Object.fromEntries(REGION_IDS.map((r) => [r, countries.filter((c) => c.r === r).flatMap((c) => c.ms.map((m): M => ({ cc: c.cc, m, d: depth(m[0]) })))])) as Record<Region, M[]>
const evDepth = new Map(events.map((e) => [e.id, depth(e.y)]))

/** What every part of the world was doing around the chosen year. */
export function Moment({ close }: { close: () => void }) {
  const year = useStore((s) => s.year), domains = useStore((s) => s.domains), pop = worldPop(year)
  const rows = useMemo(() => {
    const d = depth(year)
    return REGION_IDS.map((r) => {
      let e: Ev | null = null, k = 0.04
      for (const x of events) if (x.r === r && domains.includes(x.d)) { const v = Math.abs(evDepth.get(x.id)! - d); if (v < k) { k = v; e = x } }
      let m: M | null = null, mk = 0.03
      for (const x of byRegion[r]) { const v = Math.abs(x.d - d); if (v < mk) { mk = v; m = x } }
      return { r, e, m: !e || mk < k * 0.6 ? m : null }
    })
  }, [year, domains])
  return (
    <div className="scroll">
      <div className="phead"><h2>Meanwhile, around the world</h2><button type="button" className="x" onClick={close} aria-label="Hide this panel"><X size={18} /></button></div>
      <p className="lead">{pop ? <>About <b>{people(pop)}</b> people were alive in {formatYear(year)}.</> : year > -300000 ? 'Only small groups of people lived on Earth, hunting and gathering.' : 'Our species did not exist yet.'}</p>
      <ul className="moment">{rows.map(({ r, e, m }) => {
        const share = popShare(r, year)
        return (
          <li key={r}>
            <h3>{REGIONS[r]}{share !== null && <small title="Share of the world population">{share < 0.01 ? 'under 1' : Math.round(share * 100)}% of people</small>}</h3>
            {share !== null && <i className="share" style={{ transform: `scaleX(${share})` }} />}
            {m ? <button type="button" className="erow" onClick={() => go(`c/${m.cc}`)}><Flag cc={m.cc} size={40} /><span><small>{formatYear(m.m[0], m.m[2])}, {countryName(m.cc)}</small><strong>{m.m[1]}</strong></span></button>
              : e ? <button type="button" className="erow" onClick={() => go(`e/${e.id}`)}><Pic ev={e} thumb /><span><small>{formatYear(e.y, e.a)}, {countryName(e.cc)}</small><strong>{e.t}</strong></span></button>
              : <p className="none">No recorded event close to this time.</p>}
          </li>
        )
      })}</ul>
      <p className="credit">Population estimates: HYDE and UN, via Our World in Data. Click anywhere on the globe to see what the old maps show there.</p>
    </div>
  )
}
