import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { feature } from 'topojson-client'
import type { Topology } from 'topojson-specification'
import type { FeatureCollection, Geometry } from 'geojson'
import { borderYears, events, load } from '../lib/data'
import { kmBetween, polityAt, toShapes, type Polity, type Shape } from '../lib/geo'
import { formatYear } from '../lib/time'
import { set, useStore } from '../lib/store'
import { EventRow } from '../ui/bits'

let all: Promise<{ y: number; shapes: Shape[] }[]> | null = null
const loadAll = () => (all ??= Promise.all(borderYears.map(async (y) => { const t = await load<Topology>(`borders/${y}.json`); return { y, shapes: toShapes((feature(t, t.objects.p) as unknown as FeatureCollection<Geometry, Polity>).features) } })).catch((e) => { all = null; throw e }))

/** The names that the border maps give to the place you clicked. */
export function Spot({ lat, lon, close }: { lat: number; lon: number; close: () => void }) {
  const [list, setList] = useState<{ y: number; n: string; s: string }[] | null>(null), [err, setErr] = useState(false), year = useStore((s) => s.year)
  useEffect(() => {
    let on = true; setList(null); setErr(false)
    loadAll().then((a) => { if (!on) return; const out: { y: number; n: string; s: string }[] = []; for (const { y, shapes } of a) { const p = polityAt(shapes, [lon, lat]), n = p?.n ?? '', s = p && p.s !== p.n ? p.s : ''; if (!out.length || out.at(-1)!.n !== n || out.at(-1)!.s !== s) out.push({ y, n, s }) } setList(out) }, () => on && setErr(true))
    return () => { on = false }
  }, [lat, lon])
  const near = events.map((e) => ({ e, km: kmBetween([lat, lon], [e.lat, e.lon]) })).filter((x) => x.km < 900).sort((a, b) => a.km - b.km).slice(0, 6)
  const empty = list && !list.some((x) => x.n)
  return (
    <div className="scroll">
      <div className="phead"><h2>{empty ? 'Open water' : 'This spot on old maps'}</h2><button type="button" className="x" onClick={close} aria-label="Close"><X size={18} /></button></div>
      <p className="lead">{Math.abs(lat).toFixed(1)}° {lat >= 0 ? 'north' : 'south'}, {Math.abs(lon).toFixed(1)}° {lon >= 0 ? 'east' : 'west'}</p>
      {err && <p role="alert">The border maps did not load. Check your connection and click the globe again.</p>}
      {!list && !err && <p role="status">Reading {borderYears.length} maps</p>}
      {empty && <p>No state or people is mapped here. Click on land to see who the maps show there.</p>}
      {list && !empty && <ol className="rulers">{list.map((x, i) => { const now = year >= x.y && year < (list[i + 1]?.y ?? 9999); return <li key={x.y} data-now={now || undefined} data-none={!x.n || undefined}><button type="button" onClick={() => set({ year: x.y, playing: false })}><small>{formatYear(x.y)}</small><strong>{x.n || 'No state mapped'}</strong>{x.s && <span>under {x.s}</span>}</button></li> })}</ol>}
      {near.length > 0 && <section><h3>Events nearby</h3>{near.map(({ e, km }) => <EventRow key={e.id} ev={e} note={`${formatYear(e.y, e.a)}, ${Math.round(km)} km away`} />)}</section>}
      <p className="credit">A first idea, not proof. Each date is the first map on which a name appears, and real borders were rarely this sharp. We correct mistakes that we find, but nobody has checked every place. Data: historical-basemaps by A. Ourednik, GPL-3.0.</p>
    </div>
  )
}
