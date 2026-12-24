import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { countryByCc, events, loadCountryDetails, REGIONS, type Country } from '../lib/data'
import { depth, eraAt, formatYear } from '../lib/time'
import { THEMES } from '../lib/theme'
import { go, set, toggle, useStore } from '../lib/store'
import { CreditLine, EventRow, Flag, fmtPeople, Gloss, QuizCard, Trend, useData } from '../ui/bits'

const PILLARS: Record<string, string> = { formation: 'How the state was formed', science: 'Science and invention', economics: 'Work and trade', culture: 'Arts and ideas' }
export default function CountryPage({ c }: { c: Country }) {
  const ref = useRef<HTMLDivElement>(null), { data, error, retry } = useData(loadCountryDetails), d = data?.[c.cc], year = useStore((s) => s.year)
  useEffect(() => { ref.current?.scrollTo(0, 0); toggle('visited', 'c:' + c.cc, true) }, [c.cc])
  const mine = events.filter((e) => e.cc === c.cc), near = c.ms.reduce((m, x) => (Math.abs(depth(x[0]) - depth(year)) < Math.abs(depth(m[0]) - depth(year)) ? x : m), c.ms[0])
  const daily = d?.life ?? []
  return (
    <div className="scroll country" ref={ref}>
      <button type="button" className="x over" onClick={() => go('countries')} aria-label="Back to all countries"><X size={18} /></button>
      <div className="hero">{c.i ? <img className="pic" src={`./img/c-${c.cc}.webp`} alt={d?.img?.title ?? ''} /> : <span className="pic plate"><Flag cc={c.cc} size={120} /></span>}</div>
      <div className="body">
        <h2><Flag cc={c.cc} size={42} />{c.n}</h2>
        <p className="lead">{c.tag}</p>
        <dl className="facts"><div><dt>Capital</dt><dd>{c.cap}</dd></div><div><dt>Region</dt><dd>{REGIONS[c.r]}</dd></div><div><dt>Area</dt><dd>{Math.round(c.area).toLocaleString('en')} km²</dd></div>{c.langs.length > 0 && <div><dt>Languages</dt><dd>{c.langs.join(', ')}</dd></div>}</dl>
        <div className="acts"><a className="btn" href={`#/compare/${c.cc}`}>Compare with another country</a></div>

        <section><h3>The journey so far</h3><p className="credit">Choose a moment to turn the globe back to that time.</p>
          <ol className="tl">{c.ms.map((m) => <li key={m[0] + m[1]} data-now={m === near || undefined} style={{ '--band': THEMES[eraAt(m[0]).id].core[0] } as React.CSSProperties}><button type="button" onClick={() => set({ year: m[0], playing: false })}><small>{formatYear(m[0], m[2])}</small><span>{m[1]}</span></button></li>)}</ol>
        </section>
        {error && <p role="alert">Charts and rulers did not load. <button type="button" className="link" onClick={retry}>Try again</button></p>}
        {d?.rulers?.some((x) => x[1]) && <section><h3>Who ruled {c.cap || c.n}</h3><ol className="rulers">{d.rulers.map(([y, n], i) => <li key={y} data-none={!n || undefined} data-now={(year >= y && year < (d.rulers![i + 1]?.[0] ?? 9999)) || undefined}><button type="button" onClick={() => set({ year: y, playing: false })}><small>{formatYear(y)}</small><strong>{n?.trim().replace(/^\((.*)\)$/, '$1') || 'No state mapped'}</strong></button></li>)}</ol><p className="credit">The first map on which each name appears, so dates are approximate. Data: historical-basemaps, GPL-3.0.</p></section>}
        {d?.pop && <section><h3>In numbers</h3><Trend data={d.pop} label="Population" fmt={fmtPeople} from={-3000} />{d.lifeExp && <Trend data={d.lifeExp} label="Life expectancy" fmt={(n) => `${n.toFixed(0)} years`} />}{d.gdp && <Trend data={d.gdp} label="Output per person, in 2011 dollars" fmt={(n) => `$${Math.round(n).toLocaleString('en')}`} />}<p className="credit">Within today's borders. Population before 1800 is a rough estimate. Sources: HYDE, UN, Human Mortality Database and Maddison Project, via Our World in Data, CC BY 4.0.</p></section>}
        {mine.length > 0 && <section><h3>Events that happened here</h3>{mine.map((e) => <EventRow key={e.id} ev={e} note={formatYear(e.y, e.a)} />)}</section>}
        {d?.overview && <section><h3>The story in short</h3>{d.overview.map((p) => <p key={p}><Gloss>{p}</Gloss></p>)}</section>}
        {d?.eras && <section><h3>Chapter by chapter</h3>{d.eras.map((e, i) => <details key={e.title} open={i === 0}><summary><small>{e.period}</small>{e.title}</summary><p>{e.narrative}</p><p className="key">{e.keyMoment}</p></details>)}</section>}
        {d?.pillars && <section><h3>How each part of life changed</h3>{Object.entries(d.pillars).map(([k, v]) => <details key={k}><summary>{PILLARS[k] ?? k}</summary><p>{v}</p></details>)}</section>}
        {daily.length > 0 && <section className="life"><h3>If you had lived there</h3>{daily.map((x) => <div key={x.eraBadge}><p><b>{x.persona}</b><br /><small>{x.eraBadge.replace(' · ', ', ')}</small></p><p>{x.scene}</p></div>)}</section>}
        {d?.figures && <section><h3>People to know</h3><ul className="figs">{d.figures.map((f) => <li key={f.name}><b>{f.name}</b><span>{f.role}</span></li>)}</ul></section>}
        {d?.quiz && <section><h3>Test yourself</h3><QuizCard q={d.quiz} onDone={(ok) => ok && toggle('done', 'q:' + c.cc, true)} /></section>}
        <p className="nextc">{(() => { const same = [...countryByCc.values()].filter((x) => x.r === c.r), n = same[(same.indexOf(c) + 1) % same.length]; return <a className="btn" href={`#/c/${n.cc}`}><Flag cc={n.cc} />Next: {n.n}</a> })()}</p>
        <CreditLine c={d?.img} />
      </div>
    </div>
  )
}
