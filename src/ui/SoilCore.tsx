import { useEffect, useMemo, useRef, useState } from 'react'
import { events } from '../lib/data'
import { bands, depth, formatYear, eraAt, yearAtDepth } from '../lib/time'
import { THEMES } from '../lib/theme'
import { set, useStore } from '../lib/store'

const lum = (h: string) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); return (r * 299 + g * 587 + b * 114) / 255000 }
/** Uneven boundary between two layers, the same every time. */
const wave = (i: number, w: number, y: number) => {
  if (i === 0) return `M0 0H${w}`
  let d = `M0 ${y.toFixed(1)}`
  for (let x = 0; x <= w; x += 4) d += `L${x} ${(y + Math.sin(x * 0.11 + i * 2.1) * 2.6 + Math.sin(x * 0.31 + i * 5.3) * 1.3).toFixed(1)}`
  return d
}
export const stepEvent = (dir: 1 | -1, year: number) => {
  const list = dir > 0 ? events.find((e) => e.y > year) : [...events].reverse().find((e) => e.y < year)
  if (list) set({ year: list.y, playing: false })
}

const Patterns = () => (
  <defs>
    {bands.map(({ era }) => {
      const c = THEMES[era.id].core[1], p = { id: `pt-${era.id}`, patternUnits: 'userSpaceOnUse' as const }, s = { stroke: c, fill: 'none', strokeWidth: 1.2 }
      switch (era.pattern) {
        case 'lava': return <pattern key={era.id} {...p} width="34" height="22"><path d="M0 11q8-9 17 0t17 0M8 22q5-7 12-3" {...s} strokeWidth="1.8" /></pattern>
        case 'stones': return <pattern key={era.id} {...p} width="36" height="24"><path d="M4 7q4-6 10-3t7 5-8 5-9-7zM24 18q3-5 8-3t1 6-9-3z" fill={c} opacity=".7" /></pattern>
        case 'dots': return <pattern key={era.id} {...p} width="12" height="12"><circle cx="3" cy="3" r="1.3" fill={c} /><circle cx="9" cy="9" r="1.3" fill={c} /></pattern>
        case 'waves': return <pattern key={era.id} {...p} width="18" height="9"><path d="M0 5l4.5-4L9 5l4.500-4L18 5" {...s} /></pattern>
        case 'bricks': return <pattern key={era.id} {...p} width="26" height="14"><path d="M0 0H26M0 7H26M6 0V7M19 7V14" {...s} /></pattern>
        case 'hatch': return <pattern key={era.id} {...p} width="9" height="9"><path d="M0 9L9 0M-1 1L1-1M8 10L10 8" {...s} /></pattern>
        case 'dashes': return <pattern key={era.id} {...p} width="22" height="10"><path d="M1 3H11M12 8H20" {...s} strokeWidth="1.5" /></pattern>
        case 'coal': return <pattern key={era.id} {...p} width="16" height="8"><path d="M0 4H16" {...s} strokeWidth="2" strokeDasharray="10 3 1 2" /></pattern>
        case 'concrete': return <pattern key={era.id} {...p} width="24" height="20"><path d="M4 5l4 1-2 4zM15 12l5-1-2 5z" fill={c} /></pattern>
        default: return <pattern key={era.id} {...p} width="10" height="10"><rect width="4" height="4" fill={c} /><rect x="5" y="5" width="4" height="4" fill={c} /></pattern>
      }
    })}
  </defs>
)

/** The timeline: a sample of ground with today at the top. Drag down to dig into the past. */
export function SoilCore() {
  const year = useStore((s) => s.year), domains = useStore((s) => s.domains)
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 }), [drag, setDrag] = useState(false)
  useEffect(() => { const el = ref.current!, ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight })); ro.observe(el); return () => ro.disconnect() }, [])
  const { w, h } = size, wide = w > 80
  const at = (e: React.PointerEvent) => { const b = ref.current!.getBoundingClientRect(); set({ year: yearAtDepth((e.clientY - b.top) / b.height), playing: false }) }
  const ground = useMemo(() => w > 0 && (
    <svg width={w} height={h} aria-hidden="true">
      <Patterns />
      {bands.map(({ era, top }, i) => {
        const [base] = THEMES[era.id].core, y = top * h, d = wave(i, w, y) + `V${h}H0Z`
        return <g key={era.id}><path d={d} fill={base} /><path d={d} fill={`url(#pt-${era.id})`} opacity=".42" /></g>
      })}
      {events.filter((e) => domains.includes(e.d)).map((e) => { const y = depth(e.y) * h, dark = lum(THEMES[eraAt(e.y).id].core[0]) < 0.55; return <line key={e.id} x1={w - (wide ? 15 : 11)} x2={w - 3} y1={y} y2={y} stroke={dark ? '#fff' : '#111'} strokeOpacity=".62" strokeWidth="1" /> })}
      {wide && bands.map(({ era, top, h: bh }) => { const [base] = THEMES[era.id].core, dark = lum(base) < 0.55; return <text key={era.id} x="13" y={(top + bh / 2) * h + 5} fill={dark ? '#fff' : '#111'} stroke={base} strokeWidth="5" paintOrder="stroke" strokeLinejoin="round">{era.name}</text> })}
    </svg>
  ), [w, h, wide, domains])
  const jumpEra = (dir: number) => { const i = bands.findIndex((b) => b.era === eraAt(year)), b = bands[Math.min(Math.max(i + dir, 0), bands.length - 1)]; set({ year: yearAtDepth(b.top + b.h * 0.5), playing: false }) }
  return (
    <div className="core" ref={ref} data-drag={drag || undefined} role="slider" tabIndex={0} aria-orientation="vertical" aria-label="Time. Up is later, down is earlier." aria-valuemin={-4540000000} aria-valuemax={2026} aria-valuenow={year} aria-valuetext={`${formatYear(year)}, ${eraAt(year).name}`}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag(true); at(e) }} onPointerMove={(e) => drag && at(e)} onPointerUp={() => setDrag(false)} onPointerCancel={() => setDrag(false)}
      onWheel={(e) => { const now = performance.now(); if (now - (ref.current as unknown as { t?: number }).t! < 90) return; (ref.current as unknown as { t: number }).t = now; stepEvent(e.deltaY > 0 ? -1 : 1, year) }}
      onKeyDown={(e) => { const k = e.key; if (k === 'ArrowUp' || k === 'ArrowRight') stepEvent(1, year); else if (k === 'ArrowDown' || k === 'ArrowLeft') stepEvent(-1, year); else if (k === 'PageUp') jumpEra(-1); else if (k === 'PageDown') jumpEra(1); else if (k === 'Home') set({ year: 2026 }); else if (k === 'End') set({ year: -4540000000 }); else return; e.preventDefault() }}>
      <div className="tube">{ground}</div>
      <div className="trowel" style={{ transform: `translateY(${depth(year) * h}px)` }}><i /></div>
    </div>
  )
}
