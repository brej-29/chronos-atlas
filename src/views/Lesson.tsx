import { useMemo, useState } from 'react'
import { eventById, journeyById, loadLessons, type Lesson as L, type Lessons } from '../lib/data'
import { fromBank } from '../lib/quiz'
import { go, useStore } from '../lib/store'
import { EventRow, useData } from '../ui/bits'
import { Round } from '../ui/Round'

const Myth = ({ l }: { l: L }) => <div className="myth"><div><h3>What many people think</h3><p>{l.myth[0]}</p></div><div><h3>What we know</h3><p>{l.myth[1]}</p></div></div>
/** The questions of one theme, in random order. */
function Check({ data, l }: { data: Lessons; l: L }) {
  const [n, setN] = useState(0), qs = useMemo(() => fromBank(data.bank, l.qs), [data, l, n]) // eslint-disable-line
  return <div className="check"><Round key={n} qs={qs}>{(score) => <><p>{score === qs.length ? 'You know this one well.' : 'Read the stories again and try once more.'}</p><div className="acts center"><button type="button" className="btn" onClick={() => setN(n + 1)}>Ask me again</button></div></>}</Round></div>
}

/** One big idea with its stories, a common mistake, something to do and questions. */
export default function Lesson({ id }: { id: string }) {
  const { data, error, retry } = useData(loadLessons), j = journeyById.get(id), l = data?.lessons[id], age = useStore((s) => s.age)
  if (!j || (data && !l)) return <div className="wrap"><h1>There is no lesson here</h1><p className="lead">The link may be old.</p><div className="acts"><button type="button" className="btn main" onClick={() => go('learn')}>All lessons</button></div></div>
  return (
    <div className="wrap lesson">
      <h1>{j.title}</h1>
      <p className="lead">{j.question}</p>
      {error && <p role="alert">The lesson did not load. <button type="button" className="link" onClick={retry}>Try again</button></p>}
      {data && l && <>
        <p className="idea">{l.idea}</p>
        <div className="acts"><button type="button" className="btn main" onClick={() => go(`j/${id}/0`)}>Travel through the {j.stops.length} stories</button><button type="button" className="btn" onClick={() => go(`class/j.${id}`)}>Worksheet and lesson plan</button></div>
        <h2>The stories</h2><div className="savedlist">{j.stops.map((s) => eventById.get(s)!).map((e) => <EventRow key={e.id} ev={e} />)}</div>
        {l.words.length > 0 && <><h2>Words to know</h2><dl className="gloss">{l.words.map(([w, m]) => <div key={w}><dt>{w}</dt><dd>{m}</dd></div>)}</dl></>}
        <h2>Is that true?</h2><Myth l={l} />
        <h2>Do you know it?</h2><Check data={data} l={l} />
        <h2>Try it</h2><p className="big2">{l.make}</p>
        <h2>Talk about it</h2><p className="big2">{l.talk}</p>
        {l.care && age === 14 && <p className="credit">For teachers: {l.care}</p>}
      </>}
    </div>
  )
}
/** What stays after a journey: the idea, a common mistake and the questions. */
export function LessonEnd({ id }: { id: string }) {
  const { data } = useData(loadLessons), l = data?.lessons[id]
  return data && l ? <><h3>The big idea</h3><p className="idea">{l.idea}</p><Check data={data} l={l} /><Myth l={l} /><h3>Talk about it</h3><p>{l.talk}</p></> : null
}
