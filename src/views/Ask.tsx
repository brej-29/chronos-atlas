import { useDeferredValue, useEffect, useMemo, useState } from 'react'
import { Copy, Trash2 } from 'lucide-react'
import { eventById, loadDetail, loadLessons, loadPlay, type Ev, type Faq } from '../lib/data'
import { ask, buildIndex } from '../lib/ask'
import { fits, get, set, toast, useStore } from '../lib/store'
import { EventRow, Speak, useData } from '../ui/bits'

const TRY = ['Who built the pyramids?', 'What is a primary source?', 'How did India become free?', 'Did Vikings wear helmets with horns?']
const out = (base: string, q: string) => base + encodeURIComponent(q)

/** Ask anything: ready answers, words and stories from the atlas, and a list for what is still open. */
export default function Ask({ kind, arg }: { kind?: string; arg?: string }) {
  const ev = kind === 'e' ? eventById.get(arg ?? '') : undefined, age = useStore((s) => s.age)
  const [q, setQ] = useState(kind === 'q' ? arg ?? '' : ''), typed = useDeferredValue(q.trim())
  useEffect(() => { if (kind === 'q') setQ(arg ?? '') }, [kind, arg])
  const { data, error, retry } = useData(() => Promise.all([loadLessons(), loadPlay()])), index = useMemo(() => data && buildIndex(data[0].faq, data[1].glossary), [data])
  const found = useMemo(() => (index && typed.length > 2 ? ask(typed, index) : null), [index, typed]), stories = found?.stories.filter((e) => fits(e, age)) ?? []
  const nothing = found && !found.answers.length && !found.terms.length
  const keep = () => { set({ asked: [{ q: q.trim(), ...(ev && { ev: ev.id }) }, ...get().asked.filter((x) => x.q !== q.trim())].slice(0, 50) }); setQ(''); toast('Kept in your list of questions') }
  return (
    <div className="wrap askpage">
      <h1>Ask a question</h1>
      <p className="lead">{ev ? <>About <a className="link" href={`#/e/${ev.id}`}>{ev.t}</a>. </> : ''}Type what you want to know. The answers come from this atlas. They were prepared and checked beforehand, so nothing is made up while you type.</p>
      <input className="askbox" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Why did the Roman Empire fall?" aria-label="Your question" autoComplete="off" maxLength={200} />
      {error && <p role="alert">The answers did not load. <button type="button" className="link" onClick={retry}>Try again</button></p>}
      <div aria-live="polite">
        {found && <>
          {found.meant && <p className="meant">Searching for “{found.meant}”</p>}
          {found.answers.map((f, i) => <Answer key={f.q} f={f} open={i === 0} />)}
          {found.terms.map((g) => <article key={g.id} className="answer"><h2>{g.term}</h2><p>{g.simple}</p><p className="mutedp">{g.example}</p></article>)}
          {nothing && <p className="noanswer"><b>We have no ready answer to that.</b> {stories.length ? 'One of these stories may help.' : 'Try other words, or keep the question and ask somebody who knows.'}</p>}
          {stories.length > 0 && <section><h2>Stories to read</h2><div className="savedlist">{stories.map((e) => <EventRow key={e.id} ev={e} />)}</div></section>}
        </>}
      </div>
      {typed.length > 2 && <section className="open">
        <h2>Still wondering?</h2>
        <p>Keep the question for your teacher or your family. It stays on this device.</p>
        <div className="acts"><button type="button" className="btn main" onClick={keep}>Keep this question</button></div>
        <p>Or look further{age === 7 ? ', together with a grown-up' : ''}: <a className="link" href={out('https://simple.wikipedia.org/w/index.php?search=', typed)} target="_blank" rel="noreferrer">Simple English Wikipedia</a>, <a className="link" href={out('https://www.britannica.com/search?query=', typed)} target="_blank" rel="noreferrer">Encyclopaedia Britannica</a>. These pages open outside the atlas and receive your words.</p>
      </section>}
      {!found && (ev ? <About ev={ev} faq={data?.[0].faq ?? []} /> : <section><h2>Others have asked</h2><div className="chips asks">{TRY.map((t) => <button key={t} type="button" onClick={() => setQ(t)}>{t}</button>)}</div>
        <div className="faqs">{data?.[0].faq.map((f) => <Answer key={f.q} f={f} small />)}</div></section>)}
      <Mine />
    </div>
  )
}
function Answer({ f, open, small }: { f: Faq; open?: boolean; small?: boolean }) {
  const age = useStore((s) => s.age), evs = f.evs.map((id) => eventById.get(id)!).filter((e) => fits(e, age))
  const body = <><p>{f.a}</p><div className="acts"><Speak text={`${f.q} ${f.a}`} /></div>{evs.length > 0 && <div className="savedlist">{evs.map((e) => <EventRow key={e.id} ev={e} />)}</div>}</>
  return small || !open ? <details className={small ? undefined : 'answer'}><summary>{f.q}</summary>{body}</details> : <article className="answer"><h2>{f.q}</h2>{body}</article>
}
/** Questions that the open story can answer itself. */
function About({ ev, faq }: { ev: Ev; faq: Faq[] }) {
  const { data: d } = useData(() => loadDetail(ev.id), ev.id), more = faq.filter((f) => f.evs.includes(ev.id))
  const qs: [string, string | undefined][] = [['Why did it matter?', d?.why?.join(' ')], ['What came before it?', d?.chain?.cause], ['What happened because of it?', d?.chain?.ripple], ['How do we know?', d?.evidence], ['Who took part?', d?.figures?.map((f) => `${f.name}: ${f.role}.`).join(' ')]]
  return <section><h2>Questions this story can answer</h2>{qs.map(([q, a]) => a && <details key={q}><summary>{q}</summary><p>{a}</p></details>)}{more.map((f) => <Answer key={f.q} f={f} small />)}</section>
}
function Mine() {
  const asked = useStore((s) => s.asked); if (!asked.length) return null
  const line = (x: (typeof asked)[number]) => x.q + (x.ev ? ` (about: ${eventById.get(x.ev)?.t})` : '')
  const copy = () => navigator.clipboard.writeText('My history questions\n' + asked.map((x, i) => `${i + 1}. ${line(x)}`).join('\n')).then(() => toast('Your questions are copied'), () => toast('Copying is not allowed here'))
  return (
    <section><h2>My questions</h2>
      <ul className="mine">{asked.map((x) => <li key={x.q}><span>{x.q}{x.ev && <small>About: <a href={`#/e/${x.ev}`}>{eventById.get(x.ev)?.t}</a></small>}</span><button type="button" className="x" aria-label={`Remove: ${x.q}`} onClick={() => set({ asked: asked.filter((y) => y !== x) })}><Trash2 size={17} /></button></li>)}</ul>
      <div className="acts"><button type="button" className="btn" onClick={copy}><Copy size={17} />Copy the list</button></div>
    </section>
  )
}
