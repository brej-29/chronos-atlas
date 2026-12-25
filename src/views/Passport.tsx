import type { CSSProperties } from 'react'
import { useState, useSyncExternalStore } from 'react'
import { countries, eras, eventById, events, journeys, loadLessons, threads } from '../lib/data'
import { eraAt } from '../lib/time'
import { THEMES } from '../lib/theme'
import { forget, isShared, setShared, subscribe, toast, useStore } from '../lib/store'
import { EventRow, Flag, useData } from '../ui/bits'

export default function Passport() {
  const { visited, saved, done, best, learned, asked } = useStore((s) => s), evs = visited.map((v) => eventById.get(v)).filter((e) => !!e)
  const been = new Set([...visited.filter((v) => v.startsWith('c:')).map((v) => v.slice(2)), ...evs.map((e) => e.cc)]), total = threads.length + journeys.length, trips = done.filter((d) => [...threads, ...journeys].some((j) => j.id === d))
  const nations = countries.filter((c) => been.has(c.cc))
  const { data } = useData(loadLessons), total2 = data ? Object.keys(data.bank).length : 0
  return (
    <div className="wrap">
      <h1>Your passport</h1>
      <p className="lead">{evs.length} of {events.length} events, {nations.length} of {countries.length} countries and {trips.length} of {total} journeys. You know the answers to {learned.length}{total2 ? ` of ${total2}` : ''} questions{asked.length > 0 && <> and have <a className="link" href="#/ask">{asked.length} of your own</a></>}.</p>
      <h2>Layers you have dug through</h2>
      <ul className="layers">{[...eras].reverse().map((e) => { const all = events.filter((x) => eraAt(x.y) === e).length, n = evs.filter((x) => eraAt(x.y) === e).length, c = THEMES[e.id].core[0]; return <li key={e.id} style={{ '--band': c } as CSSProperties}><span>{e.name}</span><i><b style={{ transform: `scaleX(${n / all})` }} /></i><small>{n} of {all}</small></li> })}</ul>
      <h2>Stamps</h2>
      {nations.length ? <div className="stamps">{nations.map((c, i) => <a key={c.cc} href={`#/c/${c.cc}`} className="stamp" style={{ '--r': `${((i * 37) % 17) - 8}deg`, '--band': THEMES[eras[2 + (i % 8)].id].accent } as CSSProperties}><Flag cc={c.cc} size={40} /><b>{c.n}</b></a>)}</div> : <p>Open any event or country to collect its first stamp.</p>}
      <h2>Saved for later</h2>
      {saved.length ? <div className="savedlist">{saved.map((id) => eventById.get(id)).filter((e) => !!e).map((e) => <EventRow key={e.id} ev={e} />)}</div> : <p>Press Save on any story to keep it here.</p>}
      {Object.keys(best).length > 0 && <><h2>Best scores</h2><dl className="facts">{([['order', 'Put it in order'], ['detective', 'Time detective'], ['quiz', 'Quick quiz']] as const).map(([k, n]) => best[k] !== undefined && <div key={k}><dt>{n}</dt><dd>{best[k]}</dd></div>)}</dl></>}
      <Device />
    </div>
  )
}

/** Everything lives on this device, so it can also be cleared here. */
function Device() {
  const shared = useSyncExternalStore(subscribe, isShared), [sure, setSure] = useState(false)
  return <section className="device"><h2>This device</h2>
    <p>Your progress, saved stories and questions are stored only in this browser. There are no accounts, and nobody else can see them.</p>
    <label className="tick"><input type="checkbox" checked={shared} onChange={(e) => setShared(e.target.checked)} /><span><b>This is a shared computer</b> Forget everything when the tab is closed.</span></label>
    <div className="acts">{sure ? <><button type="button" className="btn main" onClick={() => { forget(); setSure(false); toast('Everything is cleared') }}>Yes, clear everything</button><button type="button" className="btn" onClick={() => setSure(false)}>Keep it</button></> : <button type="button" className="btn" onClick={() => setSure(true)}>Clear my progress</button>}</div>
  </section>
}
