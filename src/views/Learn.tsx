import { useMemo, useState } from 'react'
import { DOMAINS, eventById, events, journeys, loadLessons, threads, type Domain, type Ev } from '../lib/data'
import { fromBank, shuffle, storyOf } from '../lib/quiz'
import { go, useStore } from '../lib/store'
import { DomainIcon, Pic, useData } from '../ui/bits'
import { Round } from '../ui/Round'

/** Questions about stories that were read but not answered yet. */
function useDue() {
  const visited = useStore((s) => s.visited), learned = useStore((s) => s.learned), { data } = useData(loadLessons)
  const mine = data ? Object.keys(data.bank).filter((k) => visited.includes(storyOf(k))) : []
  return { data, mine, due: mine.filter((k) => !learned.includes(k)) }
}
const GAMES = [
  ['play/order', 'Put it in order', 'Was the wheel older than the flute? Slot each event into the right place on a growing timeline.', 'order', 'wheel bone-flute coins hangul-korea'],
  ['play/detective', 'Time detective', 'Read three clues about a mystery event, then click the globe where you think it happened.', 'detective', 'antikythera moai nazca great-zimbabwe'],
  ['play/quiz', 'Quick quiz', 'Ten questions, new every time, from across the whole atlas.', 'quiz', 'tutankhamun leonardo zheng-he gagarin'],
] as const

export default function Learn() {
  const best = useStore((s) => s.best), learned = useStore((s) => s.learned), { data, due } = useDue(), [q, setQ] = useState('')
  const all = [...threads, ...journeys]
  return (
    <div className="wrap">
      <h1>Learn</h1>
      <p className="lead">Ask what you want to know, practise what you have read, or take a big idea and follow it.</p>
      <div className="learntop">
        <form className="tile" onSubmit={(e) => { e.preventDefault(); go(q.trim() ? `ask/q/${encodeURIComponent(q.trim())}` : 'ask') }}>
          <h2>Ask a question</h2><p>Answers with stories and sources behind them.</p>
          <div className="askrow"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="What is a colony?" aria-label="Your question" maxLength={200} /><button type="submit" className="btn main">Ask</button></div>
        </form>
        <div className="tile">
          <h2>Practise</h2><p>{due.length ? <><b>{due.length}</b> {due.length === 1 ? 'question is' : 'questions are'} waiting about stories you have read.</> : learned.length ? 'You have answered every question about the stories you have read.' : 'Read a few stories first. Then questions about them wait here.'}</p>
          <div className="acts"><button type="button" className="btn main" onClick={() => go(due.length || learned.length ? 'practice' : 'journeys')}>{due.length ? 'Start' : learned.length ? 'Repeat some' : 'Choose a story'}</button></div>
        </div>
      </div>
      <h2>Big ideas</h2>
      <p>Each lesson has one idea, its stories, a common mistake, something to do and questions.</p>
      {(Object.keys(DOMAINS) as Domain[]).map((d) => <section key={d} className="jgroup"><h3><DomainIcon d={d} size={20} />{DOMAINS[d]}</h3><div className="ideas">{all.filter((j) => j.domain === d).map((j) => {
        const l = data?.lessons[j.id], n = l?.qs.filter((k) => learned.includes(k)).length ?? 0
        return <a key={j.id} href={`#/lesson/${j.id}`} className="ideacard"><strong>{j.title}</strong><span>{l?.idea ?? j.question}</span><small>{l ? (n ? `${n} of ${l.qs.length} questions known` : `${j.stops.length} stories, ${l.qs.length} questions`) : `${j.stops.length} stories`}</small></a>
      })}</div></section>)}
      <h2>Games</h2>
      <div className="ggrid">{GAMES.map(([to, name, text, key, pics]) => <button key={to} type="button" className="jcard game" onClick={() => go(to)}><span className="strip">{pics.split(' ').map((id) => eventById.get(id)).filter((e): e is Ev => !!e).map((e) => <Pic key={e.id} ev={e} />)}</span><strong>{name}</strong><span>{text}</span><small>{best[key] ? `Your best: ${best[key]}` : 'Not played yet'}</small></button>)}</div>
      <h2>For teachers</h2>
      <p>Lesson plans, worksheets to print and quiz links, matched to school units in India, England and the AP course.</p>
      <div className="acts"><button type="button" className="btn main" onClick={() => go('class')}>Open the classroom</button><button type="button" className="btn" onClick={() => go('glossary')}>Glossary</button><button type="button" className="btn" onClick={() => go('about')}>About our {events.length} stories and sources</button></div>
    </div>
  )
}

export function Practice() {
  const { data, mine, due } = useDue(), [n, setN] = useState(0)
  // chosen once for each round, so that a right answer does not change the list while it runs
  const qs = useMemo(() => data && fromBank(data.bank, [...shuffle(due), ...shuffle(mine.filter((k) => !due.includes(k)))].slice(0, 8)), [data, n]) // eslint-disable-line
  if (!qs) return <p className="loading" role="status">Loading questions</p>
  if (!qs.length) return <div className="wrap quizpage"><h1>Nothing to practise yet</h1><p className="lead">Open a few stories. Their questions will wait for you here.</p><div className="acts"><button type="button" className="btn main" onClick={() => go('journeys')}>Choose a story</button></div></div>
  return <div className="wrap quizpage"><Round key={n} title="Practise" qs={qs} leave={<button type="button" className="btn quiet" onClick={() => go('learn')}>Stop</button>}>{(score) => <><p>{score === qs.length ? 'All right. You really remember these stories.' : 'Wrong answers come back next time.'}</p><div className="acts center"><button type="button" className="btn main" onClick={() => setN(n + 1)}>More questions</button><button type="button" className="btn" onClick={() => go('learn')}>Back to Learn</button></div></>}</Round></div>
}
