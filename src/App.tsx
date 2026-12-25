import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { CircleHelp, Compass, Globe2, Lightbulb, Minus, Pause, Play, Plus, Presentation, Search as SearchIcon, Stamp, Volume2, VolumeX, Rows3, Flag as FlagIcon } from 'lucide-react'
import { DOMAINS, countryByCc, eventById, events, journeyById, routes, showById, type Domain, type Ev } from './lib/data'
import { depth, eraAt, formatYear, parseYear, splitYear, yearAtDepth } from './lib/time'
import { applyTheme, domainColors, THEMES } from './lib/theme'
import { fits, get, go, reduced, set, toggle, useStore, type Reading } from './lib/store'
import type { Globe, Pin } from './globe/Globe'
import { playEra } from './lib/sound'
import { DomainIcon, iconSvg, preload } from './ui/bits'
import { SoilCore, stepEvent } from './ui/SoilCore'
import { Search } from './ui/Search'
import { Moment } from './views/Moment'
import { Reader } from './views/Reader'
import { JourneyPlayer } from './views/JourneyPlayer'
import { Spot } from './views/Spot'
import Lesson from './views/Lesson'

const Wall = lazy(() => import('./views/Wall')), Journeys = lazy(() => import('./views/Journeys')), Countries = lazy(() => import('./views/Countries')), CountryPage = lazy(() => import('./views/CountryPage'))
const Compare = lazy(() => import('./views/Compare')), Games = lazy(() => import('./views/Games')), Detective = lazy(() => import('./views/Detective')), Passport = lazy(() => import('./views/Passport')), Reference = lazy(() => import('./views/Reference')), ShowPlayer = lazy(() => import('./views/Show'))
const Learn = lazy(() => import('./views/Learn')), Practice = lazy(() => import('./views/Learn').then((m) => ({ default: m.Practice }))), Ask = lazy(() => import('./views/Ask'))
const Class = lazy(() => import('./views/Class')), SharedQuiz = lazy(() => import('./views/Class').then((m) => ({ default: m.SharedQuiz })))

const NAV = [['', 'Globe', Globe2], ['wall', 'Same time', Rows3], ['journeys', 'Journeys', Compass], ['countries', 'Countries', FlagIcon], ['learn', 'Learn', Lightbulb]] as const
const PAGES = new Set(['wall', 'journeys', 'countries', 'play', 'passport', 'compare', 'glossary', 'about', 'class', 'quiz', 'learn', 'practice', 'lesson', 'ask'])
const LEARN = new Set(['play', 'class', 'quiz', 'practice', 'lesson', 'ask', 'glossary'])
const READING: [Reading, string, string][] = [[7, 'Ages 7 to 10', 'Short stories. Sad or violent ones ask first.'], [11, 'Ages 11 to 13', 'Full stories. The hardest ones ask first.'], [14, 'Ages 14 and up', 'Everything, for older pupils and adults.']]

export const pinOf = (e: Ev, rank: number, extra?: Partial<Pin>): Pin => ({ id: e.id, lat: e.lat, lon: e.lon, label: e.t, year: formatYear(e.y, e.a), color: domainColors(THEMES[eraAt(get().year).id])[e.d], img: e.i ? `./thumb/${e.id}.webp` : undefined, icon: iconSvg(e.d), rank, ...extra })
const nearby = (year: number, domains: Domain[]) => {
  const d = depth(year)
  return events.filter((e) => domains.includes(e.d)).map((e) => ({ e, k: Math.abs(depth(e.y) - d) })).sort((a, b) => a.k - b.k).filter((x, i) => i < 9 || (i < 30 && x.k < 0.022)).map((x) => x.e)
}

export default function App() {
  const path = useStore((s) => s.path), year = useStore((s) => s.year), playing = useStore((s) => s.playing), domains = useStore((s) => s.domains), borders = useStore((s) => s.borders), showRoutes = useStore((s) => s.routes), intro = useStore((s) => s.intro)
  const [view, arg, arg2] = path, era = eraAt(year)
  const host = useRef<HTMLDivElement>(null), overlay = useRef<HTMLDivElement>(null), globe = useRef<Globe | null>(null)
  const [ready, setReady] = useState(false), [tip, setTip] = useState<{ x: number; y: number; n: string; s: string } | null>(null), [spot, setSpot] = useState<{ lat: number; lon: number } | null>(null), [find, setFind] = useState(false), [failed, setFailed] = useState(false)
  const isPage = PAGES.has(view) && !(view === 'play' && arg === 'detective')
  const ev = view === 'e' ? eventById.get(arg) : undefined, journey = view === 'j' ? journeyById.get(arg) : undefined, step = Math.min(Math.max(0, Math.floor(+(arg2 || 0)) || 0), (journey?.stops.length ?? 1) - 1), country = view === 'c' ? countryByCc.get(arg) : undefined
  const detective = view === 'play' && arg === 'detective', show = view === 'watch' ? showById.get(arg) : undefined
  const sound = useStore((s) => s.sound)

  // the page takes the pigments of the year you are in
  useEffect(() => { applyTheme(era.id); globe.current?.setTheme(era.id) }, [era.id, ready])

  useEffect(() => {
    let g: Globe | undefined, gone = false
    // three.js is big, so the page is already readable while it loads
    import('./globe/Globe').then((m) => {
    if (gone) return
    g = new m.Globe(host.current!, overlay.current!)
    globe.current = g
    if (import.meta.env.DEV) Object.assign(window, { globe: g })
    g.setTheme(eraAt(get().year).id)
    g.onPick = (id) => { const p = get().path; if (p[0] === 'j') { const k = journeyById.get(p[1])?.stops.indexOf(id) ?? -1; if (k >= 0) return go(`j/${p[1]}/${k}`) } if (eventById.has(id)) go(`e/${id}`) }
    g.onHover = (h) => setTip(h && { x: h.x, y: h.y, n: h.polity.n, s: h.polity.s !== h.polity.n ? h.polity.s : '' })
    g.ready.then(() => { setReady(true); preload() })
    }).catch(() => setFailed(true))
    return () => { gone = true; g?.destroy() }
  }, [])
  // sound follows the era. After a reload it waits for the first touch, as browsers require
  useEffect(() => {
    if (!sound) return playEra(null)
    const go = () => playEra(eraAt(get().year).id)
    if (navigator.userActivation?.hasBeenActive ?? true) return go()
    addEventListener('pointerdown', go, { once: true }); return () => removeEventListener('pointerdown', go)
  }, [sound, era.id])
  useEffect(() => { globe.current?.setRunning(!isPage); if (isPage) setTip(null) }, [isPage, ready])
  useEffect(() => { globe.current?.setYear(year) }, [year, ready])
  useEffect(() => { globe.current?.setBorders(borders && !detective) }, [borders, ready, detective])
  useEffect(() => { globe.current?.setRoutes(show ? routes.filter((r) => show.routes.includes(r.id) && year >= r.start) : showRoutes && !journey && !detective ? routes.filter((r) => year >= r.start && year <= r.end && domains.includes(r.domain)) : [], (r) => domainColors(THEMES[era.id])[r.domain]) }, [year, showRoutes, journey, detective, show, domains, ready, era.id])
  useEffect(() => { globe.current && (globe.current.onGround = detective ? globe.current.onGround : (lat, lon) => { setTip(null); setSpot({ lat, lon }) }) }, [detective, ready])

  // open panels push the globe to the side
  const [panel, setPanel] = useState(true)
  const hasPanel = !isPage && !intro && (panel || !!ev || !!journey || !!country || !!spot || detective || !!show)
  useEffect(() => {
    const fit = () => { const m = innerWidth < 820; if (intro && !view) return globe.current?.setShift(m ? 0 : -innerWidth * 0.2, m ? innerHeight * 0.21 : 0); globe.current?.setShift(m || !hasPanel ? 0 : Math.min(country ? 300 : 215, innerWidth * 0.2) - 40, m && hasPanel ? innerHeight * (ev || journey || country || show ? 0.28 : 0.2) : m ? 20 : 0) }
    fit(); addEventListener('resize', fit); return () => removeEventListener('resize', fit)
  }, [hasPanel, !!country, !!show, ready, intro, view])

  // where to look
  useEffect(() => { if (ev) { setSpot(null); set({ year: ev.y, playing: false }); toggle('visited', ev.id, true); globe.current?.goTo(ev.lat, ev.lon, 3.1) } }, [ev?.id, ready])
  useEffect(() => {
    const g = globe.current; if (!g) return
    if (!journey) { g.setPath(null); return }
    setSpot(null)
    const e = eventById.get(journey.stops[step])!
    set({ year: e.y, playing: false }); toggle('visited', e.id, true); g.goTo(e.lat, e.lon, 3.3)
    g.setPath(journey.stops.map((id) => { const x = eventById.get(id)!; return [x.lon, x.lat] }), step)
  }, [journey?.id, step, ready])
  useEffect(() => { const g = globe.current; if (!g) return; void g.setCountry(country?.num ?? null); if (country) { setSpot(null); g.goTo(country.ll[0], country.ll[1], country.area > 3e6 ? 4.4 : country.area > 3e5 ? 3.3 : 2.5) } }, [country?.cc, ready])

  const pins = useMemo<Pin[]>(() => {
    if (detective || show || intro) return []
    if (journey) return journey.stops.map((id, i) => pinOf(eventById.get(id)!, Math.abs(i - step), { big: Math.abs(i - step) < 2 }))
    if (country) return events.filter((e) => e.cc === country.cc).map((e) => pinOf(e, Math.abs(depth(e.y) - depth(year))))
    const list = nearby(year, domains)
    if (ev && !list.includes(ev)) list.unshift(ev)
    return list.map((e, i) => pinOf(e, i))
  }, [year, domains, journey, step, country, ev, detective, show, era.id, intro])
  // the detective game and the moving maps place their own pins
  useEffect(() => { if (!detective && !show) globe.current?.setPins(pins, ev?.id ?? journey?.stops[step]) }, [pins, ev, journey, step, ready, detective, show])

  // play: drift upward through the layers
  useEffect(() => {
    if (!playing) return
    let raf = 0, last = performance.now(), d = depth(get().year)
    const tick = (t: number) => { d -= Math.min(0.05, (t - last) / 1000) / 80; last = t; if (d <= 0) return set({ playing: false, year: 2026 }); set({ year: yearAtDepth(d) }); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [playing])

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.('input,select,textarea,[role=slider]')
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setFind(true); return }
      if (typing || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return
      if (e.key === '/') { e.preventDefault(); setFind(true) }
      else if (e.key === 'Escape') { setSpot(null); if (['e', 'c', 'j', 'watch'].includes(get().path[0])) go('') }
      else if (get().path[0] === undefined && !get().intro) { if (e.key === 'ArrowDown') stepEvent(-1, get().year); else if (e.key === 'ArrowUp') stepEvent(1, get().year); else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); set({ playing: !get().playing }) } }
    }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [])

  const start = (to: string, y?: number) => { set({ intro: false, ...(y !== undefined && { year: y }) }); go(to) }
  useEffect(() => { const g = globe.current; if (!g || !ready) return; if (intro && !view) { g.goTo(18, 20, 5.2, 0); g.setSpin(4) } else g.setSpin(0) }, [intro, ready, view])
  useEffect(() => { if (view && intro) set({ intro: false }) }, [view, intro])

  const side = country ? 'c' : journey ? 'j' : ev ? 'e' : detective ? 'd' : show ? 'w' : spot ? 's' : panel ? 'm' : ''
  return (
    <MotionConfig reducedMotion="user" transition={{ type: 'spring', duration: 0.5, bounce: 0 }}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <div className="app" data-page={isPage || undefined} data-intro={(intro && !view) || undefined} data-panel={hasPanel || undefined}>
        <div className="stage" ref={host} inert={isPage}><div className="overlay" ref={overlay} /></div>
        {failed && <p className="nogl" role="alert">This browser could not start WebGL, so the globe is hidden. Journeys, countries and the same-time chart still work.</p>}
        {tip && !isPage && <div className="tip" style={{ transform: `translate(${tip.x + 14}px,${tip.y + 16}px)` }}><b>{tip.n}</b>{tip.s && <span>ruled by {tip.s}</span>}</div>}

        <header className="top">
          <button type="button" className="brand" onClick={() => { go(''); setSpot(null) }}><Mark /><span>Chronos Atlas</span></button>
          <nav aria-label="Main">{NAV.map(([id, name, Icon]) => { const on = (view ?? '') === id || (id === '' && view === 'e') || (id === 'journeys' && (view === 'j' || view === 'watch')) || (id === 'learn' && LEARN.has(view)) || (id === 'countries' && (view === 'c' || view === 'compare')); return <a key={id} href={`#/${id}`} aria-current={on ? 'page' : undefined}><Icon size={18} aria-hidden /><span>{name}</span></a> })}</nav>
          <div className="tools">
            <button type="button" onClick={() => setFind(true)} aria-label="Search" title="Search (Ctrl K)"><SearchIcon size={18} /></button>
            <a href="#/ask" aria-label="Ask a question" title="Ask a question"><CircleHelp size={18} /></a>
            <AgeMenu />
            <SoundToggle />
            <a className="wide" href="#/class" aria-label="Classroom" title="Classroom: lesson plans, worksheets, quizzes"><Presentation size={18} /></a>
            <a href="#/passport" aria-label="Your passport" title="Your passport"><Stamp size={18} /></a>
          </div>
        </header>

        {!isPage && !(intro && !view) && <>
          <SoilCore />
          {!detective && <Readout />}
          {!detective && !show && <Controls panel={panel} setPanel={setPanel} zoom={(k) => globe.current?.zoom(k)} plain={side === 'm' || side === ''} />}
        </>}

        <main id="main" tabIndex={-1}>
          <AnimatePresence mode="popLayout">
            {intro && !view && <Intro key="intro" ready={ready || failed} start={start} />}
            {!isPage && !(intro && !view) && side && (
              <motion.aside key={side} className="panel" data-kind={side} initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 14, transition: { duration: 0.16 } }}>
                {country ? <Suspense fallback={<Loading />}><CountryPage c={country} /></Suspense> : journey ? <JourneyPlayer j={journey} step={step} /> : ev ? <Reader ev={ev} /> : detective ? <Suspense fallback={<Loading />}><Detective globe={globe.current} /></Suspense> : show ? <Suspense fallback={<Loading />}><ShowPlayer key={show.id} show={show} globe={globe.current} /></Suspense>
                  : spot ? <Spot {...spot} close={() => setSpot(null)} /> : <Moment close={() => setPanel(false)} />}
              </motion.aside>
            )}
            {isPage && (
              <motion.div key={view} className="page" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.12 } }}>
                <Suspense fallback={<Loading />}>
                  {view === 'wall' ? <Wall /> : view === 'journeys' ? <Journeys /> : view === 'countries' ? <Countries /> : view === 'compare' ? <Compare a={arg} b={arg2} /> : view === 'learn' || (view === 'play' && !arg) ? <Learn /> : view === 'practice' ? <Practice /> : view === 'lesson' ? <Lesson key={arg} id={arg ?? ''} /> : view === 'ask' ? <Ask kind={arg} arg={arg2} /> : view === 'play' ? <Games game={arg} /> : view === 'passport' ? <Passport /> : view === 'class' ? <Class start={arg} /> : view === 'quiz' ? <SharedQuiz key={path.join('/')} k={arg ?? ''} age={arg2 ?? ''} seed={path[3] ?? ''} /> : <Reference tab={view} />}
                </Suspense>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
        <Search open={find} close={() => setFind(false)} />
        <Toast />
      </div>
    </MotionConfig>
  )
}

const Loading = () => <p className="loading" role="status">Loading</p>
const Mark = () => <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><clipPath id="mk"><circle cx="16" cy="16" r="15" /></clipPath><g clipPath="url(#mk)"><path fill="#2B4BE0" d="M0 0h32v9H0z" /><path fill="#F0C04A" d="M0 8q8 3 16 0t16 0v8H0z" /><path fill="#74285C" d="M0 14q8-3 16 0t16 0v8H0z" /><path fill="#2272C3" d="M0 20q8 3 16 0t16 0v7H0z" /><path fill="#A9582A" d="M0 25q8-2 16 0t16 0v8H0z" /></g><circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>

/** Who is reading decides how long the stories are and which ones ask first. */
function Ages() {
  const age = useStore((s) => s.age)
  return <div className="ages" role="group" aria-label="Who is reading?">{READING.map(([a, name]) => <button key={a} type="button" aria-pressed={age === a} onClick={() => set({ age: a })}>{name}</button>)}</div>
}
function AgeMenu() {
  const age = useStore((s) => s.age), pop = useRef<HTMLDivElement>(null)
  return <>
    <button type="button" className="agebtn" popoverTarget="agemenu" aria-label={`Reading age: ${READING.find((r) => r[0] === age)![1]}. Change`} title="Reading age">{age}+</button>
    <div id="agemenu" ref={pop} popover="auto" className="agemenu"><h3>Who is reading?</h3>{READING.map(([a, name, text]) => <button key={a} type="button" aria-pressed={age === a} onClick={() => { set({ age: a, toast: { text: `${name}: the stories fit now`, k: Date.now() } }); pop.current?.hidePopover() }}><b>{name}</b><span>{text}</span></button>)}</div>
  </>
}
function SoundToggle() {
  const on = useStore((s) => s.sound)
  return <button type="button" aria-pressed={on} onClick={() => set({ sound: !on, toast: { text: on ? 'Sound is off' : 'Sound is on. It changes with every era', k: Date.now() } })} aria-label="Era sounds" title="Soft sounds for each era">{on ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
}
function Toast() {
  const t = useStore((s) => s.toast)
  useEffect(() => { if (!t) return; const id = setTimeout(() => set({ toast: null }), 2600); return () => clearTimeout(id) }, [t])
  return <div className="toasts" role="status"><AnimatePresence>{t && <motion.div key={t.k} className="toast" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}>{t.text}</motion.div>}</AnimatePresence></div>
}

function Readout() {
  const year = useStore((s) => s.year), era = eraAt(year), { n, unit } = splitYear(year)
  const [edit, setEdit] = useState(false)
  return (
    <div className="readout">
      {edit ? <form onSubmit={(e) => { e.preventDefault(); const y = parseYear(String(new FormData(e.currentTarget).get('y'))); if (y === null) set({ toast: { text: 'Try 1969, 500 BCE or 66 million years ago', k: Date.now() } }); else set({ year: y, playing: false }); setEdit(false) }}><input name="y" autoFocus aria-label="Go to a year" placeholder="500 BCE" onBlur={() => setEdit(false)} /></form>
        : <button type="button" className="year" onClick={() => setEdit(true)} title="Type a year" data-long={n.length > 5 || undefined}><span>{n}</span><small>{unit}</small></button>}
      <div className="erawrap">
        <button type="button" className="era" popoverTarget="pigment">{era.name}</button>
        <div id="pigment" popover="auto" className="pigment"><div className="swatch">{THEMES[era.id].core.concat(THEMES[era.id].land, THEMES[era.id].accent).map((c, i) => <i key={i} style={{ background: c }} />)}</div><p>{era.blurb}</p><h3>Painted in {era.pigment.toLowerCase().replace('yinmn', 'YInMn').replace('egyptian', 'Egyptian').replace('tyrian', 'Tyrian').replace('prussian', 'Prussian')}</h3><p>{era.pigmentNote}</p>{era.id === 'deep' && <p><small>Continents are drawn where they are today. They have moved a great deal since.</small></p>}</div>
      </div>
    </div>
  )
}

function Controls({ panel, setPanel, zoom, plain }: { panel: boolean; setPanel: (b: boolean) => void; zoom: (k: number) => void; plain: boolean }) {
  const playing = useStore((s) => s.playing), domains = useStore((s) => s.domains), borders = useStore((s) => s.borders), showRoutes = useStore((s) => s.routes)
  const all = Object.keys(DOMAINS) as Domain[]
  return (
    <div className="controls">
      <button type="button" className="play" onClick={() => { if (get().path[0]) go(''); set({ playing: !playing }) }} aria-label={playing ? 'Pause time' : 'Play through time'}>{playing ? <Pause size={20} /> : <Play size={20} />}</button>
      <div className="chips" role="group" aria-label="Kinds of events">
        {all.map((d) => <button key={d} type="button" aria-pressed={domains.includes(d)} onClick={() => { const solo = domains.length === all.length ? [d] : domains.includes(d) ? domains.filter((x) => x !== d) : [...domains, d]; set({ domains: solo.length ? solo : all }) }}><DomainIcon d={d} size={16} /><span>{DOMAINS[d]}</span></button>)}
      </div>
      <div className="chips" role="group" aria-label="Map layers">
        <button type="button" aria-pressed={borders} onClick={() => set({ borders: !borders })}>Borders</button>
        <button type="button" aria-pressed={showRoutes} onClick={() => set({ routes: !showRoutes })}>Routes</button>
        {plain && <button type="button" aria-pressed={panel} onClick={() => setPanel(!panel)}>This moment</button>}
      </div>
      <div className="zoom"><button type="button" aria-label="Zoom in" onClick={() => zoom(0.78)}><Plus size={18} /></button><button type="button" aria-label="Zoom out" onClick={() => zoom(1.28)}><Minus size={18} /></button></div>
    </div>
  )
}

function Intro({ ready, start }: { ready: boolean; start: (to: string, y?: number) => void }) {
  // one opening move: the ground falls away through every age, then stops
  useEffect(() => {
    if (!ready || reduced()) { set({ year: -2560 }); return }
    let raf = 0; const t0 = performance.now(), a = 0, b = depth(-2560)
    const tick = (t: number) => { if (!get().intro) return; const k = Math.min(1, (t - t0) / 5200), e = 1 - Math.pow(1 - k, 2.2); set({ year: yearAtDepth(a + (b - a) * e) }); if (k < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [ready])
  const year = useStore((s) => s.year), surprise = () => { const ok = events.filter((e) => fits(e)), e = ok[Math.floor(Math.random() * ok.length)]; start(`e/${e.id}`, e.y) }
  return (
    <motion.section className="intro" exit={{ opacity: 0, y: -20, transition: { duration: 0.25 } }}>
      <h1>Dig through the history of everything</h1>
      <p>Turn the globe, drop down through time, and see what the whole world was doing in the same moment.</p>
      <div className="cta">
        <button type="button" className="btn main" onClick={() => start('', -4540000000)}>Start at the beginning</button>
        <button type="button" className="btn" onClick={() => start('journeys')}>Follow a story</button>
        <button type="button" className="btn" onClick={surprise}>Surprise me</button>
      </div>
      <Ages />
      <p className="introyear" aria-hidden="true">{formatYear(year)}<span>{eraAt(year).name}</span></p>
    </motion.section>
  )
}
