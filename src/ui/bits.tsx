import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { countryName, eventById, load, loadPlay, type Credit, type Domain, type Ev, type Film, type Play, type Quiz, type Series } from '../lib/data'
import { formatYear, people } from '../lib/time'
import { go, set, toggle, useStore } from '../lib/store'
import { canSpeak, onVoices, say } from '../lib/voice'
import { duck } from '../lib/sound'

const PATHS: Record<Domain, string> = {
  power: '<path d="M3 7l4.5 5L12 5l4.5 7L21 7l-2 12H5z"/>',
  science: '<path d="M9 3h6M10 3v6L4.5 18.4A1.8 1.8 0 0 0 6 21h12a1.8 1.8 0 0 0 1.5-2.6L14 9V3M7.6 14h8.8"/>',
  arts: '<path d="M18.4 2.6a2 2 0 0 1 3 3L13 14l-3-3zM9.2 12.4c-2.8 0-4 1.8-4 3.8s-1 3-2.2 3c1 1.6 3 1.8 5 1.8 3 0 5-2 5-4.8z"/>',
  trade: '<circle cx="12" cy="12" r="9"/><path d="M12 6.5v11M15 9.3c-1-1.2-5.2-1.4-5.2.9s5.2 1.2 5.2 3.6-4.3 2-5.7.6"/>',
  people: '<circle cx="8.5" cy="7.5" r="3.5"/><path d="M2 20c0-4 2.7-6 6.5-6s6.5 2 6.5 6M16 4.3a3.4 3.4 0 0 1 0 6.4M18.2 14.4c2.4.8 3.8 2.6 3.8 5.6"/>',
  nature: '<path d="M2.5 20 9.5 7l4 7.2 2-3.2L21.5 20zM16.5 6.5h.01"/>',
}
export const iconSvg = (d: Domain) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PATHS[d]}</svg>`
export const DomainIcon = ({ d, size = 18 }: { d: Domain; size?: number }) => <span className="dicon" style={{ width: size, height: size, color: `var(--${d})` }} dangerouslySetInnerHTML={{ __html: iconSvg(d) }} />

export function useData<T>(loader: () => Promise<T>, key = '') {
  const [got, setGot] = useState<{ key: string; data: T } | null>(null), [error, setError] = useState(false), [n, setN] = useState(0)
  useEffect(() => { let on = true; setError(false); loader().then((data) => on && setGot({ key, data }), () => on && setError(true)); return () => { on = false } }, [n, key]) // eslint-disable-line
  return { data: got?.key === key ? got.data : null, error, retry: () => setN((x) => x + 1) }
}

/** Picture with a drawn fallback, so a card is never an empty box. */
export function Pic({ ev, thumb, className = '', eager }: { ev: Ev; thumb?: boolean; className?: string; eager?: boolean }) {
  const [bad, setBad] = useState(false)
  if (!ev.i || bad) return <div className={`pic plate ${className}`} style={{ '--c': `var(--${ev.d})` } as CSSProperties}><DomainIcon d={ev.d} size={thumb ? 20 : 54} /></div>
  return <img className={`pic ${className}`} src={`./${thumb ? 'thumb' : 'img'}/${ev.id}.webp`} alt={thumb ? '' : ev.t} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setBad(true)} />
}
export const CreditLine = ({ c }: { c?: Credit }) => c ? (
  <p className="credit">Image: {c.artist || 'unknown author'}, {c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="noreferrer">{c.license}</a> : c.license || 'see source'}, via <a href={c.page} target="_blank" rel="noreferrer">Wikimedia Commons</a></p>
) : null
export const Flag = ({ cc, size = 22 }: { cc: string; size?: number }) => <img className="flag" src={`./flags/${cc}.svg`} alt="" width={size} height={size * 0.75} loading="lazy" />

export const EventRow = ({ ev, note, onClick }: { ev: Ev; note?: ReactNode; onClick?: () => void }) => (
  <button type="button" className="erow" onClick={onClick ?? (() => go(`e/${ev.id}`))}>
    <Pic ev={ev} thumb />
    <span><small>{note ?? <>{formatYear(ev.y, ev.a)}, {countryName(ev.cc)}</>}</small><strong>{ev.t}</strong></span>
  </button>
)

// ---------- words with explanations
let glossRe: { re: RegExp; map: Map<string, Play['glossary'][number]> } | null = null
export function Gloss({ children: text }: { children: string }) {
  const [g, setG] = useState(glossRe)
  useEffect(() => {
    if (!glossRe) loadPlay().then((p) => {
      const map = new Map(p.glossary.flatMap((x) => [x.term, ...x.matches].map((m) => [m.toLowerCase(), x] as const)))
      glossRe = { map, re: new RegExp(`\\b(${[...map.keys()].sort((a, b) => b.length - a.length).map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi') }
      setG(glossRe)
    }, () => {})
  }, [])
  const parts = useMemo(() => {
    if (!g) return [text]
    const out: ReactNode[] = [], seen = new Set<string>()
    let at = 0
    for (const m of text.matchAll(g.re)) {
      const e = g.map.get(m[0].toLowerCase())!
      if (seen.has(e.id) || seen.size > 4) continue
      seen.add(e.id); out.push(text.slice(at, m.index), <Term key={m.index} word={m[0]} e={e} />); at = m.index + m[0].length
    }
    return [...out, text.slice(at)]
  }, [text, g])
  return <>{parts}</>
}
let tid = 0
function Term({ word, e }: { word: string; e: Play['glossary'][number] }) {
  const id = useMemo(() => `term-${++tid}`, []), btn = useRef<HTMLButtonElement>(null), pop = useRef<HTMLSpanElement>(null)
  const place = () => { const b = btn.current!.getBoundingClientRect(), p = pop.current!; p.style.left = `${Math.max(12, Math.min(b.left - 20, innerWidth - 312))}px`; p.style.top = b.bottom + 190 > innerHeight ? `${b.top - p.offsetHeight - 8}px` : `${b.bottom + 8}px` }
  return <><button ref={btn} type="button" className="term" popoverTarget={id}>{word}</button><span ref={pop} popover="auto" id={id} className="termpop" onToggle={(ev) => (ev as unknown as ToggleEvent).newState === 'open' && place()}><strong>{e.term}</strong>{e.simple}<em>{e.example}</em></span></>
}

// ---------- charts
export function Trend({ data, label, fmt, w = 640, h = 170, from }: { data: Series; label: string; fmt: (n: number) => string; w?: number; h?: number; from?: number }) {
  const [hover, setHover] = useState<number | null>(null)
  const pts = useMemo(() => data.filter((d) => from === undefined || d[0] >= from), [data, from])
  if (pts.length < 2) return null
  const x0 = pts[0][0], x1 = pts.at(-1)![0], max = Math.max(...pts.map((p) => p[1])), L = 4, R = 4, T = 26, B = 22
  const X = (y: number) => L + ((y - x0) / (x1 - x0)) * (w - L - R), Y = (v: number) => T + (1 - v / max) * (h - T - B)
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)} ${Y(p[1]).toFixed(1)}`).join('')
  const p = pts[hover ?? pts.length - 1]
  return (
    <figure className="trend">
      <figcaption>{label}<b>{fmt(p[1])}<small>{formatYear(p[0] || 1)}</small></b></figcaption>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${label}: ${fmt(pts[0][1])} in ${formatYear(x0 || 1)}, ${fmt(pts.at(-1)![1])} in ${formatYear(x1)}`}
        onPointerMove={(e) => { const b = e.currentTarget.getBoundingClientRect(), y = x0 + ((e.clientX - b.left) / b.width) * (x1 - x0); setHover(pts.reduce((m, q, i) => (Math.abs(q[0] - y) < Math.abs(pts[m][0] - y) ? i : m), 0)) }} onPointerLeave={() => setHover(null)}>
        <line x1={L} x2={w - R} y1={h - B} y2={h - B} className="axis" />
        <path d={`${line}L${X(x1)} ${h - B}L${X(x0)} ${h - B}Z`} className="area" /><path d={line} className="stroke" />
        <circle cx={X(p[0])} cy={Y(p[1])} r="5" className="dot" />
        <text x={L} y={h - 5}>{formatYear(x0 || 1)}</text><text x={w - R} y={h - 5} textAnchor="end">{formatYear(x1)}</text>
      </svg>
    </figure>
  )
}
export const fmtPeople = (n: number) => people(n)

// ---------- quiz card used by journeys, countries and games
export function QuizCard({ q, onDone }: { q: Quiz; onDone?: (right: boolean) => void }) {
  const [pick, setPick] = useState<number | null>(null)
  useEffect(() => setPick(null), [q])
  return (
    <div className="quiz">
      <h3>{q.question}</h3>
      <div className="opts">{q.options.map((o, i) => (
        <button key={o} type="button" disabled={pick !== null} data-state={pick === null ? '' : i === q.correctIndex ? 'right' : i === pick ? 'wrong' : 'off'} onClick={() => { setPick(i); onDone?.(i === q.correctIndex) }}>{o}</button>
      ))}</div>
      {pick !== null && <p className="explain" role="status"><b>{pick === q.correctIndex ? 'Correct. ' : 'Not quite. '}</b>{q.explanation}</p>}
    </div>
  )
}

export function Speak({ text }: { text: string }) {
  const [on, setOn] = useState(false), can = useSyncExternalStore(onVoices, canSpeak)
  useEffect(() => { setOn(false) }, [text])
  useEffect(() => { if (!on) return; duck(true); const stop = say(text, () => setOn(false)); return () => { stop(); duck(false) } }, [on]) // eslint-disable-line
  if (!can) return null
  return <button type="button" className="btn quiet" aria-pressed={on} onClick={() => setOn(!on)}>{on ? 'Stop reading' : 'Read aloud'}</button>
}
export function SaveButton({ id }: { id: string }) {
  const on = useStore((s) => s.saved.includes(id))
  return <button type="button" className="btn quiet" aria-pressed={on} onClick={() => toggle('saved', id)}>{on ? 'Saved' : 'Save'}</button>
}
export const jumpTo = (id: string) => { const e = eventById.get(id); if (e) set({ year: e.y, playing: false }) }

/** Loads an article summary only when asked. Text is CC BY-SA and shown with its source. */
export function WikiMore({ title }: { title: string }) {
  const [open, setOpen] = useState(false), [text, setText] = useState<string[] | null>(null), [err, setErr] = useState(false)
  useEffect(() => { setOpen(false); setText(null); setErr(false) }, [title])
  const url = `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`
  const fetchIt = () => {
    setOpen(true); setErr(false)
    fetch(`https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', origin: '*', format: 'json', formatversion: '2', redirects: '1', prop: 'extracts', exintro: '1', explaintext: '1', titles: title })}`)
      .then((r) => r.json()).then((j) => setText((j.query.pages[0].extract as string).split('\n').filter(Boolean).slice(0, 5))).catch(() => setErr(true))
  }
  return (
    <section className="wiki">
      {!open && <button type="button" className="btn" onClick={fetchIt}>Load the Wikipedia introduction</button>}
      {open && !text && !err && <p role="status">Loading from Wikipedia</p>}
      {err && <p role="alert">Wikipedia could not be reached. Check your connection, then <button type="button" className="link" onClick={fetchIt}>try again</button>.</p>}
      {text?.map((p) => <p key={p}>{p}</p>)}
      <p className="credit">Article: <a href={url} target="_blank" rel="noreferrer">{title} on Wikipedia</a>{text && ', text under CC BY-SA 4.0'}</p>
    </section>
  )
}
/** Archive film, streamed from Wikimedia Commons only after a click. */
export function FilmBox({ film: f }: { film: Film }) {
  const [on, setOn] = useState(false), [bad, setBad] = useState(false)
  useEffect(() => { setOn(false); setBad(false) }, [f])
  const long = f.secs >= 100 ? `${Math.round(f.secs / 60)} minutes` : `${f.secs} seconds`
  return (
    <section className="film">
      <h3>Watch</h3>
      {on && !bad ? <video src={f.src} controls autoPlay playsInline onError={() => setBad(true)} aria-label={f.text} />
        : <button type="button" className="still" onClick={() => setOn(true)} disabled={bad} aria-label={`Play film: ${f.text}`}><img src={`./${f.poster}`} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.visibility = 'hidden' }} /><i aria-hidden="true" /></button>}
      <p>{f.text}</p>
      {bad && <p role="alert">The film could not be played here. <a className="link" href={f.page} target="_blank" rel="noreferrer">Watch it on Wikimedia Commons</a></p>}
      <p className="credit">{long}, {f.by || 'unknown author'}, {f.license}, streamed from <a href={f.page} target="_blank" rel="noreferrer">Wikimedia Commons</a></p>
    </section>
  )
}
export const preload = () => { load('data/play.json').catch(() => {}) }
