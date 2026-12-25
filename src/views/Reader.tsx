import { useEffect, useMemo, useRef } from 'react'
import { X } from 'lucide-react'
import { countryName, countryByCc, DOMAINS, eventById, events, loadDetail, threadsOf, type Ev } from '../lib/data'
import { depth, formatYear } from '../lib/time'
import { go, useStore } from '../lib/store'
import { CreditLine, DomainIcon, EventRow, FilmBox, Flag, Gloss, Pic, SaveButton, Speak, useData, WikiMore } from '../ui/bits'

export function Reader({ ev }: { ev: Ev }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.scrollTo(0, 0); ref.current?.querySelector('h2')?.focus({ preventScroll: true }) }, [ev.id])
  return <div className="scroll reader" ref={ref} key={ev.id}><button type="button" className="x over" onClick={() => go('')} aria-label="Close story"><X size={18} /></button><Story ev={ev} /></div>
}

export function Story({ ev, intro }: { ev: Ev; intro?: string }) {
  const { data, error, retry } = useData(() => loadDetail(ev.id), ev.id), simple = useStore((s) => s.simple), d = data
  const same = useMemo(() => { const k = depth(ev.y); return events.filter((e) => e.r !== ev.r && e.id !== ev.id).map((e) => ({ e, v: Math.abs(depth(e.y) - k) })).sort((a, b) => a.v - b.v).slice(0, 4).map((x) => x.e) }, [ev])
  const spoken = [ev.t, d?.kid && simple ? d.kid : ev.s, ...(simple ? [] : d?.story ?? []), ...(d?.why ?? [])].join('. ')
  return <>
    <div className="hero"><Pic ev={ev} eager /></div>
    <div className="body">
      <p className="meta"><DomainIcon d={ev.d} /> {DOMAINS[ev.d]} <span>{formatYear(ev.y, ev.a)}</span></p>
      <h2 tabIndex={-1}>{ev.t}</h2>
      <p className="place">{countryByCc.has(ev.cc) ? <a href={`#/c/${ev.cc}`}><Flag cc={ev.cc} />{ev.p}</a> : ev.p}</p>
      {intro && <p className="bridge">{intro}</p>}
      <p className="lead"><Gloss>{simple && d?.kid ? d.kid : ev.s}</Gloss></p>
      <div className="acts"><Speak text={spoken} /><SaveButton id={ev.id} /></div>
      {error && <p role="alert">The full story did not load. <button type="button" className="link" onClick={retry}>Try again</button></p>}
      {d && <>
        {!simple && d.story?.map((p) => <p key={p}><Gloss>{p}</Gloss></p>)}
        {simple ? <p>{ev.s}</p> : d.kid && <aside className="wow"><p>{d.fun || d.kid}</p></aside>}
        {d.film && <FilmBox film={d.film} />}
        {d.why && <section><h3>Why it mattered</h3>{d.why.length > 1 ? <ul className="why">{d.why.map((w) => <li key={w}>{w}</li>)}</ul> : <p>{d.why[0]}</p>}</section>}
        {!simple && d.chain && <section><h3>What led to what</h3><ol className="chain">
          <li><b>Before</b><p>{d.chain.cause}</p>{d.chain.from && <LinkTo id={d.chain.from} />}</li><li><b>Turning point</b><p>{d.chain.turn}</p></li><li><b>After</b><p>{d.chain.ripple}</p>{d.chain.to && <LinkTo id={d.chain.to} />}</li></ol></section>}
        {d.life && <section className="life"><h3>If you had lived there</h3><p><b>{d.life.persona}</b></p><p>{d.life.scene}</p><dl><dt>Tools</dt><dd>{d.life.tools}</dd><dt>Food</dt><dd>{d.life.food}</dd><dt>Hope</dt><dd>{d.life.hope}</dd></dl></section>}
        {!simple && d.figures && <section><h3>People</h3><ul className="figs">{d.figures.map((f) => <li key={f.name}><b>{f.name}</b><span>{f.role}</span></li>)}</ul></section>}
        {!simple && d.evidence && <section><h3>How we know</h3><p>{d.evidence}</p></section>}
      </>}
      {threadsOf(ev.id).length > 0 && <section><h3>Part of a bigger story</h3>{threadsOf(ev.id).map((t) => <a key={t.id} className="tlink" href={`#/j/${t.id}/${t.stops.indexOf(ev.id)}`}><DomainIcon d={t.domain} /><span><strong>{t.title}</strong><small>Stop {t.stops.indexOf(ev.id) + 1} of {t.stops.length}</small></span></a>)}</section>}
      <section><h3>At the same time</h3>{same.map((e) => <EventRow key={e.id} ev={e} />)}</section>
      {d?.sources && <section><h3>Check it yourself</h3><ul className="srcs">{d.sources.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul></section>}
      {d && <WikiMore title={d.wiki} />}
      {d?.books && !simple && <section><h3>Books to find in a library</h3><ul className="books">{d.books.map((b) => <li key={b.title}><b>{b.title}</b><span>{b.author}, {b.year}. {b.note}</span></li>)}</ul></section>}
      <CreditLine c={d?.img} />
    </div>
  </>
}
const LinkTo = ({ id }: { id: string }) => { const e = eventById.get(id)!; return <a className="link" href={`#/e/${id}`}>{e.t}, {countryName(e.cc)}</a> }
