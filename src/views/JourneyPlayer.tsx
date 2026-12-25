import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Pause, Play, X } from 'lucide-react'
import { eventById, loadDetail, type Journey } from '../lib/data'
import { formatYear } from '../lib/time'
import { fits, go, set, toggle, useStore } from '../lib/store'
import { duck } from '../lib/sound'
import { say } from '../lib/voice'
import { LessonEnd } from './Lesson'
import { Story } from './Reader'

const gap = (a: number, b: number) => { const y = b - a; return y >= 1e6 ? `${Math.round(y / 1e6).toLocaleString('en')} million years later` : y > 1 ? `${Math.round(y).toLocaleString('en')} years later` : y === 1 ? 'A year later' : 'The same year' }

export function JourneyPlayer({ j, step }: { j: Journey; step: number }) {
  const ref = useRef<HTMLDivElement>(null), dir = useRef(1), last = useRef(step), [end, setEnd] = useState(false), [tour, setTour] = useState(false), age = useStore((s) => s.age)
  const done = useStore((s) => s.done.includes(j.id))
  if (last.current !== step) { dir.current = step > last.current ? 1 : -1; last.current = step }
  const ev = eventById.get(j.stops[step])!, prev = step > 0 ? eventById.get(j.stops[step - 1]) : undefined
  const to = (i: number) => { setEnd(false); go(`j/${j.id}/${i}`) }
  const finish = () => { setEnd(true); if (!done) { toggle('done', j.id, true); set({ toast: { text: `Journey finished: ${j.title}`, k: Date.now() } }) } }
  useEffect(() => { ref.current?.scrollTo(0, 0) }, [step, end])
  // the guided tour reads each stop aloud, then flies on
  useEffect(() => {
    if (!tour || end) return
    let stop = () => {}, live = true
    duck(true)
    loadDetail(ev.id).catch(() => undefined).then((d) => {
      if (!live) return
      const bridge = j.bridges?.[ev.id] ?? (prev ? `${gap(prev.y, ev.y)}.` : j.question)
      const told = !fits(ev, age) ? ['This story is for older readers.'] : age === 7 ? d?.young ?? [d?.kid ?? ev.s] : [ev.s, d?.story?.[0]]
      stop = say([bridge, ev.t, ...told].filter(Boolean).map((x) => x!.replace(/[.\s]*$/, /[?!]$/.test(x!) ? '' : '.')).join(' '), () => { if (step < j.stops.length - 1) to(step + 1); else { setTour(false); finish() } })
    })
    return () => { live = false; stop(); duck(false) }
  }, [tour, step, end, j.id]) // eslint-disable-line
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.target as HTMLElement).closest('input,[role=slider]') || document.querySelector('dialog[open]')) return; if (e.key === 'ArrowRight') step < j.stops.length - 1 ? to(step + 1) : finish(); if (e.key === 'ArrowLeft' && step > 0) to(step - 1) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  return <>
    <div className="jhead">
      <div className="phead"><h2>{j.title}</h2><button type="button" className="x" onClick={() => go('journeys')} aria-label="Leave this journey"><X size={18} /></button></div>
      <div className="steps" role="group" aria-label="Stops">{j.stops.map((id, i) => { const e = eventById.get(id)!; return <button key={id} type="button" aria-label={`Stop ${i + 1}: ${e.t}, ${formatYear(e.y)}`} aria-current={i === step && !end ? 'step' : undefined} data-past={i < step || end || undefined} onClick={() => to(i)} /> })}</div>
    </div>
    <div className="scroll reader" ref={ref}>
      <AnimatePresence mode="popLayout" initial={false} custom={dir.current}>
        <motion.div key={end ? 'end' : ev.id} initial={{ opacity: 0, x: dir.current * 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
          {end ? <div className="body finish"><h2>You reached the end</h2><p className="lead">{j.stops.length} stops, from {formatYear(eventById.get(j.stops[0])!.y)} to {formatYear(eventById.get(j.stops.at(-1)!)!.y)}. This journey is now in your passport.</p><LessonEnd id={j.id} /><div className="acts"><button type="button" className="btn main" onClick={() => go('journeys')}>Choose another journey</button><button type="button" className="btn" onClick={() => to(0)}>Start again</button></div></div>
            : <Story ev={ev} intro={j.bridges?.[ev.id] ?? (prev ? `${gap(prev.y, ev.y)}.` : j.question)} />}
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="jnav"><button type="button" className="btn" disabled={step === 0} onClick={() => to(end ? step : step - 1)}><ArrowLeft size={17} /> Back</button>{end ? <span>Finished</span> : <button type="button" className="btn quiet" aria-pressed={tour} onClick={() => setTour(!tour)} title="Reads each stop aloud and moves on">{tour ? <Pause size={17} /> : <Play size={17} />}{tour ? 'Pause tour' : 'Guided tour'}</button>}{!end && <button type="button" className="btn main" onClick={() => (step < j.stops.length - 1 ? to(step + 1) : finish())}>{step < j.stops.length - 1 ? 'Next' : 'Finish'} <ArrowRight size={17} /></button>}</div>
  </>
}
