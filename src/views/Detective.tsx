import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import type { Globe } from '../globe/Globe'
import { domainColors, THEMES } from '../lib/theme'
import { eventById, loadPlay } from '../lib/data'
import { kmBetween } from '../lib/geo'
import { eraAt, formatYear } from '../lib/time'
import { get, go, set } from '../lib/store'
import { iconSvg, useData } from '../ui/bits'
import { record } from './Games'

const CASES = 5
export default function Detective({ globe }: { globe: Globe | null }) {
  const { data, error, retry } = useData(loadPlay), [seed, setSeed] = useState(0), [n, setN] = useState(0), [clues, setClues] = useState(1), [score, setScore] = useState(0), [res, setRes] = useState<{ km: number; pts: number } | null>(null)
  const cases = useMemo(() => data && [...data.cases].sort(() => Math.random() - 0.5).slice(0, CASES), [data, seed]), c = cases?.[n], over = cases && n >= cases.length
  useEffect(() => { if (globe) globe.goTo(15, 20, 5) }, [n, seed, globe])
  useEffect(() => { if (over) record('detective', score) }, [over, score])
  useEffect(() => {
    if (!globe) return
    globe.onGround = (lat, lon) => {
      if (!c || res) return
      const km = Math.round(kmBetween([lat, lon], [c.lat, c.lon])), pts = Math.max(0, Math.round((1000 - Math.max(0, km - 150) / 5) * (1.2 - clues * 0.2)))
      setRes({ km, pts }); setScore((s) => s + pts)
      const col = domainColors(THEMES[eraAt(c.year).id]); set({ year: c.year })
      globe.setPins([{ id: 'guess', lat, lon, label: 'Your guess', year: '', color: col.nature, icon: '<b>?</b>', rank: 0, big: true }, { id: c.event, lat: c.lat, lon: c.lon, label: c.title, year: formatYear(c.year), color: col.power, img: eventById.get(c.event)?.i ? `./thumb/${c.event}.webp` : undefined, icon: iconSvg('power'), rank: 1, big: true }])
      globe.setPath([[lon, lat], [c.lon, c.lat]]); globe.goTo((lat + c.lat) / 2, c.lon, km > 5000 ? 5.2 : 3.4)
    }
    return () => { globe.onGround = undefined }
  }, [globe, c, res, clues])
  const next = () => { setRes(null); setClues(1); setN(n + 1); globe?.setPins([]); globe?.setPath(null) }
  useEffect(() => { globe?.setPins([]); globe?.setPath(null); return () => { globe?.setPins([]); globe?.setPath(null) } }, [globe])
  return (
    <div className="scroll detective">
      <div className="phead"><h2>Time detective</h2><button type="button" className="x" onClick={() => go('play')} aria-label="Leave game"><X size={18} /></button></div>
      {error && <p role="alert">The cases did not load. <button type="button" className="link" onClick={retry}>Try again</button></p>}
      {over ? <><p className="lead">Case closed. You scored <b>{score}</b> points in {CASES} cases.</p><p>Your best is {Math.max(score, get().best.detective ?? 0)}. A perfect detective scores 5,000.</p><button type="button" className="btn main" onClick={() => { setSeed(seed + 1); setN(0); setScore(0) }}>Open five new cases</button></>
        : c && <><p className="lead">Case {n + 1} of {CASES}, <b>{score}</b> points</p>
          <ol className="clues">{c.clues.slice(0, res ? 3 : clues).map((x) => <li key={x}>{x}</li>)}</ol>
          {!res ? <><p>Click the globe where it happened.</p>{clues < 3 && <button type="button" className="btn" onClick={() => setClues(clues + 1)}>Show another clue, for fewer points</button>}</>
            : <div role="status"><h3>{c.title}, {formatYear(c.year)}</h3><p><b>{res.km < 300 ? 'Spot on.' : res.km < 1500 ? 'Close.' : 'Far away this time.'}</b> You were {res.km.toLocaleString('en')} km away and earned {res.pts} points.</p><p>{c.debrief}</p><div className="acts"><button type="button" className="btn main" autoFocus onClick={next}>{n + 1 === CASES ? 'See your score' : 'Next case'}</button></div></div>}</>}
    </div>
  )
}
