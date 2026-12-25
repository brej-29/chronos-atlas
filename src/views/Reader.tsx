import { useEffect, useMemo, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { countryName, countryByCc, DOMAINS, eventById, events, loadDetail, loadLessons, threadsOf, type Ev, type Kind, type Voice } from '../lib/data'
import { formatYear, lifetimes, sameTime } from '../lib/time'
import { fromBank, SKILLS, storyOf } from '../lib/quiz'
import { fits, go, toggle, useStore } from '../lib/store'
import { CreditLine, DomainIcon, EventRow, FilmBox, Flag, Gloss, Pic, QuizCard, SaveButton, Speak, useData, WikiMore } from '../ui/bits'

const KIND: Record<Kind, string> = { reference: 'Encyclopedia', museum: 'Museum or institution', time: 'Archive or original text', research: 'Research', book: 'Book', news: 'Newspaper' }
const REPORT = 'https://github.com/brej-29/chronos-atlas/issues/new?title='

export function Reader({ ev }: { ev: Ev }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => { ref.current?.scrollTo(0, 0); ref.current?.querySelector('h2')?.focus({ preventScroll: true }) }, [ev.id])
  return <div className="scroll reader" ref={ref} key={ev.id}><button type="button" className="x over" onClick={() => go('')} aria-label="Close story"><X size={18} /></button><Story ev={ev} /></div>
}

export function Story({ ev, intro }: { ev: Ev; intro?: string }) {
  const { data, error, retry } = useData(() => loadDetail(ev.id), ev.id), { data: learn } = useData(loadLessons), age = useStore((s) => s.age), d = data
  const [long, setLong] = useState(false), [opened, setOpened] = useState(false), young = age === 7 && !long, closed = !fits(ev, age) && !opened
  const same = useMemo(() => events.filter((e) => e.r !== ev.r && sameTime(e.y, ev.y) && fits(e, age)).sort((a, b) => Math.abs(a.y - ev.y) - Math.abs(b.y - ev.y)).slice(0, 4), [ev, age])
  const text = young ? d?.young ?? [d?.kid, ev.s].filter((x): x is string => !!x) : [ev.s, ...(d?.story ?? [])], ago = lifetimes(ev.y)
  const spoken = [ev.t, ...text, ...(d?.why ?? [])].join('. ').replace(/\.\. /g, '. '), sources = young ? d?.sources?.filter((s) => s[2] === 'reference' || s[2] === 'museum').slice(0, 2) : d?.sources
  const land = countryName(ev.cc), linked = !ev.w && countryByCc.has(ev.cc)
  const head = <>
    <p className="meta"><DomainIcon d={ev.d} /> {DOMAINS[ev.d]} <span>{formatYear(ev.y, ev.a)}</span></p>
    <h2 tabIndex={-1}>{ev.t}</h2>
    <p className="place">{linked && ev.p.endsWith(', ' + land) ? ev.p.slice(0, -land.length - 2) : ev.p === land && linked ? '' : ev.p}{linked && <a href={`#/c/${ev.cc}`} title="The country that is there today"><Flag cc={ev.cc} />{land} today</a>}</p>
  </>
  if (closed) return <div className="body gate">{head}
    <div className="care"><h3>Before you read</h3><p>{d?.care ? `This story is about ${d.care}.` : 'This story has sad or violent parts.'} We suggest it for ages {ev.m} and up. Read it with an adult, or choose another story.</p></div>
    <div className="acts"><button type="button" className="btn" onClick={() => setOpened(true)}>Open the story</button><button type="button" className="btn main" onClick={() => history.back()}>Go back</button></div></div>
  return <>
    <div className="hero"><Pic ev={ev} eager /></div>
    <div className="body">
      {head}
      {intro && <p className="bridge">{intro}</p>}
      {d?.care && !opened && <p className="bridge">This story is about {d.care}.</p>}
      {young ? text.map((p, i) => <p key={p} className={i ? 'easy' : 'lead'}><Gloss>{p}</Gloss></p>) : <p className="lead"><Gloss>{ev.s}</Gloss></p>}
      {ago && <p className="ago">That was {ago}.</p>}
      <div className="acts"><Speak text={spoken} /><SaveButton id={ev.id} />{age === 7 && <button type="button" className="btn quiet" aria-pressed={long} onClick={() => setLong(!long)}>{long ? 'Short story' : 'Longer story'}</button>}</div>
      {error && <p role="alert">The full story did not load. <button type="button" className="link" onClick={retry}>Try again</button></p>}
      {d && <>
        {!young && d.story?.map((p) => <p key={p}><Gloss>{p}</Gloss></p>)}
        {!young && (d.fun || d.kid) && <aside className="wow"><p>{d.fun || d.kid}</p></aside>}
        {d.film && <FilmBox film={d.film} />}
        {d.why && <section><h3>Why it mattered</h3>{d.why.length > 1 ? <ul className="why">{d.why.map((w) => <li key={w}><Gloss>{w}</Gloss></li>)}</ul> : <p><Gloss>{d.why[0]}</Gloss></p>}</section>}
        {!young && d.chain && <section><h3>What led to what</h3><ol className="chain">
          <li><b>Before</b><p><Gloss>{d.chain.cause}</Gloss></p>{d.chain.from && <LinkTo id={d.chain.from} />}</li><li><b>Turning point</b><p><Gloss>{d.chain.turn}</Gloss></p></li><li><b>After</b><p><Gloss>{d.chain.ripple}</Gloss></p>{d.chain.to && <LinkTo id={d.chain.to} />}</li></ol></section>}
        {d.life && <section className="life"><h3>If you had lived there</h3><p><b>{d.life.persona}</b></p><p>{d.life.scene}</p><dl><dt>Tools</dt><dd>{d.life.tools}</dd><dt>Food</dt><dd>{d.life.food}</dd><dt>Hope</dt><dd>{d.life.hope}</dd></dl></section>}
        {!young && d.figures && <section><h3>People</h3><ul className="figs">{d.figures.map((f) => <li key={f.name}><b>{f.name}</b><span>{f.role}</span></li>)}</ul></section>}
        {(d.evidence || ev.a) && <section><h3>How do we know?</h3>{d.evidence && <p><Gloss>{d.evidence}</Gloss></p>}{ev.a && <p className="sure">The year is an estimate. New finds may change it.</p>}</section>}
        {!young && learn?.voices[ev.id] && <VoiceBox v={learn.voices[ev.id]} />}
        {learn && <Think id={ev.id} />}
      </>}
      <section className="wonder"><h3>Still wondering?</h3><p>Ask about this story, or keep your question for your teacher.</p><a className="btn" href={`#/ask/e/${ev.id}`}>Ask a question</a></section>
      {threadsOf(ev.id).length > 0 && <section><h3>Part of a bigger story</h3>{threadsOf(ev.id).map((t) => <a key={t.id} className="tlink" href={`#/j/${t.id}/${t.stops.indexOf(ev.id)}`}><DomainIcon d={t.domain} /><span><strong>{t.title}</strong><small>Stop {t.stops.indexOf(ev.id) + 1} of {t.stops.length}</small></span></a>)}</section>}
      {same.length > 0 && <section><h3>Around the same time</h3>{same.map((e) => <EventRow key={e.id} ev={e} />)}</section>}
      {!!sources?.length && <section><h3>{young ? 'Look it up with a grown-up' : 'Check it yourself'}</h3><ul className="srcs">{sources.map(([t, u, k]) => <li key={u}><small>{KIND[k]}</small><a href={u} target="_blank" rel="noreferrer">{t}</a></li>)}</ul></section>}
      {d && !young && <WikiMore title={d.wiki} />}
      {d?.books && !young && <section><h3>Books to find in a library</h3><ul className="books">{d.books.map((b) => <li key={b.title}><b>{b.title}</b><span>{b.author}, {b.year}. {b.note}</span></li>)}</ul></section>}
      {!young && <p className="credit">Found a mistake? <a href={REPORT + encodeURIComponent(`Mistake in: ${ev.t}`)} target="_blank" rel="noreferrer">Tell us on GitHub</a>. Please say where you read it differently.</p>}
      <CreditLine c={d?.img} />
    </div>
  </>
}
const LinkTo = ({ id }: { id: string }) => { const e = eventById.get(id)!; return <a className="link" href={`#/e/${id}`}>{e.t}, {countryName(e.cc)}</a> }
/** A short original text with a question, and what a good answer says behind a click. */
export const VoiceBox = ({ v }: { v: Voice }) => (
  <section className="voice"><h3>In their own words</h3><blockquote>{v.text}</blockquote><p className="by">{v.who}</p>
    <p><b>{v.ask}</b></p><details><summary>What a good answer says</summary><p>{v.key}</p></details>
    <p className="credit">{v.note}. <a href={v.link} target="_blank" rel="noreferrer">Read the source</a></p></section>
)
/** A question about the story. A right answer counts as learned, a wrong one comes back under Practise. */
function Think({ id }: { id: string }) {
  const { data } = useData(loadLessons), qs = useMemo(() => (data ? fromBank(data.bank, Object.keys(data.bank).filter((k) => storyOf(k) === id)) : []), [data, id]), q = qs[0]
  return q ? <section className="think"><h3>Think about it</h3><p className="skill">{SKILLS[q.skill!]}</p><QuizCard q={q} onDone={(ok) => ok && toggle('learned', q.key!, true)} /></section> : null
}
