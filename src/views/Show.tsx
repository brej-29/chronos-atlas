import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import type { Globe } from '../globe/Globe'
import { eventById, type Show } from '../lib/data'
import { depth, eraAt, formatYear, yearAtDepth } from '../lib/time'
import { domainColors, THEMES } from '../lib/theme'
import { go, reduced, set, useStore } from '../lib/store'
import { duck } from '../lib/sound'
import { say } from '../lib/voice'
import { iconSvg } from '../ui/bits'

/** A story told by the map itself: the year runs, borders move, and places light up when their moment comes. */
export default function ShowPlayer({ show, globe }: { show: Show; globe: Globe | null }) {
  const [i, setI] = useState(0), [on, setOn] = useState(true), [voice, setVoice] = useState(false), [ended, setEnded] = useState(false)
  const year = useStore((s) => s.year), step = show.steps[i], shown = useRef('')
  const reached = show.points.filter((p) => p[0] <= year)

  useEffect(() => { setI(0); setOn(true); setEnded(false); shown.current = '' }, [show.id])
  // fly there and let the years run
  useEffect(() => {
    const [to, lat, lon, dist] = step
    globe?.goTo(lat, lon, innerWidth < 820 ? dist * 1.25 : dist)
    const from = i ? show.steps[i - 1][0] : to, a = depth(from), b = depth(to), t0 = performance.now(), dur = reduced() || from === to ? 1 : 3400
    let raf = 0
    const tick = (t: number) => { const k = Math.min(1, Math.max(0, (t - t0) / dur)); set({ year: k === 1 ? to : yearAtDepth(a + (b - a) * k), playing: false }); if (k < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [i, show.id, globe]) // eslint-disable-line
  // move on when the caption has been read
  useEffect(() => {
    if (!on || ended) return
    const next = () => { if (i < show.steps.length - 1) setI(i + 1); else { setOn(false); setEnded(true) } }
    if (voice) { duck(true); const stop = say(step[4], next); return () => { stop(); duck(false) } }
    const t = setTimeout(next, Math.max(6500, step[4].length * 68)); return () => clearTimeout(t)
  }, [i, on, voice, ended, show.id]) // eslint-disable-line
  // places that have had their moment
  useEffect(() => {
    const key = show.id + reached.length + eraAt(year).id
    if (!globe || shown.current === key) return
    shown.current = key
    const col = domainColors(THEMES[eraAt(year).id])[show.domain], n = reached.length
    globe.setPins(reached.map(([y, lat, lon, label, id], k) => ({ id: id ?? `x${k}`, lat, lon, label, year: formatYear(y), color: col, img: id && eventById.get(id)?.i ? `./thumb/${id}.webp` : undefined, icon: iconSvg(show.domain), rank: n - k, pulse: true })))
  }, [year, globe, show.id]) // eslint-disable-line
  useEffect(() => () => { globe?.setPins([]) }, [globe, show.id])

  const to = (k: number) => { setEnded(false); setI(k) }
  const latest = reached.slice(-5).reverse()
  return <>
    <div className="jhead">
      <div className="phead"><h2>{show.title}</h2><button type="button" className="x" onClick={() => go('journeys')} aria-label="Leave"><X size={18} /></button></div>
      <div className="steps" role="group" aria-label="Scenes">{show.steps.map((s, k) => <button key={k} type="button" aria-label={`Scene ${k + 1}, ${formatYear(s[0])}`} aria-current={k === i ? 'step' : undefined} data-past={k < i || undefined} onClick={() => to(k)} />)}</div>
    </div>
    <div className="scroll show">
      <p className="meta">{formatYear(step[0])}</p>
      <p className="caption" key={i} aria-live="polite">{step[4]}</p>
      {ended ? <div className="acts"><button type="button" className="btn main" onClick={() => go(show.after)}>Read the full story</button><button type="button" className="btn" onClick={() => { to(0); setOn(true) }}>Watch again</button></div>
        : latest.length > 0 && <ul className="lit">{latest.map((p) => <li key={p[3] + p[0]}><small>{formatYear(p[0])}</small>{p[4] ? <a href={`#/e/${p[4]}`}>{p[3]}</a> : <span>{p[3]}</span>}</li>)}</ul>}
      {show.points.length > 25 && <p className="count"><b>{reached.length}</b> of {show.points.length}</p>}
    </div>
    <div className="jnav">
      <button type="button" className="btn" disabled={!i} onClick={() => to(i - 1)} aria-label="Previous scene"><ArrowLeft size={17} /></button>
      <button type="button" className="btn main" onClick={() => { if (ended) to(0); setOn(!on) }}>{on ? <Pause size={17} /> : <Play size={17} />}{on ? 'Pause' : 'Play'}</button>
      <button type="button" className="btn quiet" aria-pressed={voice} onClick={() => setVoice(!voice)}>{voice ? <Volume2 size={17} /> : <VolumeX size={17} />}Voice</button>
      <button type="button" className="btn" disabled={i === show.steps.length - 1} onClick={() => to(i + 1)} aria-label="Next scene"><ArrowRight size={17} /></button>
    </div>
  </>
}
