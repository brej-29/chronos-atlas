import { useState } from 'react'
import { REGIONS, REGION_IDS, countries, type Region } from '../lib/data'
import { go, useStore } from '../lib/store'
import { Flag } from '../ui/bits'

const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export default function Countries() {
  const [q, setQ] = useState(''), [r, setR] = useState<Region | ''>(''), visited = useStore((s) => s.visited)
  const list = countries.filter((c) => (!r || c.r === r) && (!q || fold(c.n + ' ' + c.cap).includes(fold(q))))
  return (
    <div className="wrap">
      <h1>The journey of every country</h1>
      <p className="lead">{countries.length} countries, each with its own timeline, rulers and turning points.</p>
      <div className="filters">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a country or capital" aria-label="Find a country or capital" />
        <div className="chips" role="group" aria-label="Region"><button type="button" aria-pressed={!r} onClick={() => setR('')}>All</button>{REGION_IDS.map((x) => <button key={x} type="button" aria-pressed={r === x} onClick={() => setR(x)}>{REGIONS[x]}</button>)}</div>
        <a className="btn" href="#/compare">Compare two countries</a>
      </div>
      <div className="cgrid">{list.map((c) => (
        <button key={c.cc} type="button" className="ccard" onClick={() => go(`c/${c.cc}`)}>
          {c.i ? <img className="pic" src={`./img/c-${c.cc}.webp`} alt="" loading="lazy" decoding="async" /> : <span className="pic plate"><Flag cc={c.cc} size={72} /></span>}
          <span className="cname"><Flag cc={c.cc} size={26} /><strong>{c.n}</strong></span>
          <span>{c.tag}</span>{visited.includes('c:' + c.cc) && <small>In your passport</small>}
        </button>))}</div>
      {!list.length && <p>No country matches “{q}”. Check the spelling or choose All.</p>}
    </div>
  )
}
