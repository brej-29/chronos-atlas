import { useEffect, useMemo, useState } from 'react'
import { Link2, Printer, RefreshCw } from 'lucide-react'
import { countries, countryName, eras, events, journeys, loadDetail, loadLessons, threads, type Detail, type Ev, type Lesson, type Lessons, type Unit, type Voice } from '../lib/data'
import { AGES, ENOUGH, FROM, makeQuestions, placed, sample, seeded, shuffle, topicOf, type Age, type Question, type Topic } from '../lib/quiz'
import { formatYear } from '../lib/time'
import { go, set, toast, useStore } from '../lib/store'
import { Pic, useData } from '../ui/bits'
import { Round } from '../ui/Round'

const LINES = (n: number) => Array.from({ length: n }, (_, i) => <i key={i} className="rule" />)
const NEEDS = { a: { order: 5, match: 5, quiz: 4 }, b: { order: 7, match: 6, quiz: 6 }, c: { order: 8, match: 6, quiz: 8 } }
const rand = () => 1 + Math.floor(Math.random() * 9999)
const WEB = 'https://chronos-atlas.brejesh-bala.workers.dev/'
const LETTERS = 'ABCDEFGH'

const unitId = (u: Unit) => `${u.stage}|${u.title}`
export default function Class({ start }: { start?: string }) {
  const saved = useStore((s) => s.saved), [key, setKey] = useState(start && topicOf(start) ? start : 'j.south-freedom'), [age, setAge] = useState<Age>('b'), [seed, setSeed] = useState(1), [answers, setAnswers] = useState(true), [unit, setUnit] = useState<Unit | null>(null), [ready, setReady] = useState(false)
  const { data, error, retry } = useData(loadLessons)
  const mine = 's.' + saved.slice(0, 20).join('.'), found = topicOf(key, age), whole = topicOf(key) ?? topicOf('j.south-freedom')!, topic = found && unit && key[0] === 's' ? { ...found, title: unit.title } : found
  const byCount = useMemo(() => countries.filter((c) => events.filter((e) => e.cc === c.cc).length >= ENOUGH), [])
  const frames = [...new Set(data?.units.map((u) => u.frame))], chosen = (k: string) => { setKey(k); setSeed(1) }
  const nameOf = (k: string) => k[0] === 's' ? 'Chosen stories' : topicOf(k)?.title ?? k
  // the desktop app has no public address, so its links point to the web version
  const link = `${location.protocol.startsWith('http') && !/localhost$/.test(location.hostname) ? location.href.split('#')[0] : WEB}#/quiz/${key}/${age}/${seed}`
  const copy = () => navigator.clipboard.writeText(link).then(() => toast('Quiz link copied'), () => toast('Copy the link from the box'))
  return (
    <div className="wrap classroom">
      <div className="noprint">
        <h1>Classroom</h1>
        <p className="lead">Choose a school unit or a topic, and an age. You get a lesson plan, a worksheet with answers and a quiz link for the whole class. Free, no accounts, and nothing about pupils is collected.</p>
        {error && <p role="alert">Lessons and school units did not load. <button type="button" className="link" onClick={retry}>Try again</button></p>}
        <div className="cform">
          <label className="full"><span>School unit</span>
            <select value={unit ? unitId(unit) : ''} onChange={(e) => { const u = data?.units.find((x) => unitId(x) === e.target.value) ?? null; setUnit(u); if (u) chosen(u.keys[0]) }}>
              <option value="">Not following a school unit</option>
              {frames.map((f) => <optgroup key={f} label={f}>{data!.units.filter((u) => u.frame === f).map((u) => <option key={unitId(u)} value={unitId(u)}>{u.stage}: {u.title}</option>)}</optgroup>)}
            </select></label>
          {unit && <div className="full"><span>Topics that fit this unit</span><div className="chips" role="group" aria-label="Topics that fit this unit">{unit.keys.map((k) => <button key={k} type="button" aria-pressed={key === k} onClick={() => chosen(k)}>{nameOf(k)}</button>)}</div><p className="credit">The matching is ours and not official. Compare with the <a href={unit.url} target="_blank" rel="noreferrer">official page</a>.</p></div>}
          <label><span>Topic</span>
            <select value={key} onChange={(e) => { setUnit(null); chosen(e.target.value) }}>{unit && key[0] === 's' && <option value={key}>Stories for: {unit.title}</option>}
              <optgroup label="How things evolved">{threads.map((t) => <option key={t.id} value={`j.${t.id}`}>{t.title}</option>)}</optgroup>
              <optgroup label="Turning points">{journeys.map((t) => <option key={t.id} value={`j.${t.id}`}>{t.title}</option>)}</optgroup>
              <optgroup label="The same time around the world">{eras.map((t) => <option key={t.id} value={`a.${t.id}`}>{t.name}</option>)}</optgroup>
              <optgroup label="One country">{byCount.map((c) => <option key={c.cc} value={`c.${c.cc}`}>{c.n}</option>)}</optgroup>
              <optgroup label="Your own">{topicOf(mine) ? <option value={mine}>The {Math.min(20, saved.length)} stories you saved</option> : <option disabled>Save at least four stories to build your own</option>}</optgroup>
            </select></label>
          <div><span id="agel">Age</span><div className="chips" role="group" aria-labelledby="agel">{(Object.keys(AGES) as Age[]).map((a) => <button key={a} type="button" aria-pressed={age === a} onClick={() => setAge(a)}>{AGES[a]}</button>)}</div></div>
          <label><span>Quiz link</span><input readOnly value={link} onFocus={(e) => e.target.select()} /></label>
          <label className="check"><input type="checkbox" checked={answers} onChange={(e) => setAnswers(e.target.checked)} />Print the answers on their own page</label>
        </div>
        {!!topic?.left && <p className="credit">{topic.left} {topic.left === 1 ? 'story is' : 'stories are'} left out, because we suggest {topic.left === 1 ? 'it' : 'them'} for older pupils.</p>}
        {!topic && <p role="alert">Most stories in “{whole.title}” are meant for older pupils. Choose an older age or another topic.</p>}
        <div className="acts">
          <button type="button" className="btn main" disabled={!topic || !ready} onClick={() => print()}><Printer size={18} />Print or save as PDF</button>
          <button type="button" className="btn" onClick={copy}><Link2 size={18} />Copy quiz link</button>
          <button type="button" className="btn" onClick={() => go(`quiz/${key}/${age}/${seed}`)}>Try the quiz</button>
          <button type="button" className="btn" onClick={() => setSeed(rand())}><RefreshCw size={18} />New questions</button>
        </div>
      </div>
      {topic && data && <Papers key={key + age + seed} id={key[0] === 'j' ? key.slice(2) : ''} data={data} topic={topic} age={age} seed={seed} answers={answers} link={link} onReady={setReady} />}
    </div>
  )
}

function Papers({ id, data: learn, topic, age, seed, answers, link, onReady }: { onReady: (ok: boolean) => void; id: string; data: Lessons; topic: Topic; age: Age; seed: number; answers: boolean; link: string }) {
  const need = NEEDS[age], lesson = learn.lessons[id] as Lesson | undefined
  const voice = age === 'a' ? undefined : shuffle(topic.evs.filter((e) => learn.voices[e.id]), seeded(seed + 3))[0], v = voice && learn.voices[voice.id]
  const w = useMemo(() => {
    const rnd = seeded(seed), order = sample(topic.evs, need.order, rnd), mixed = shuffle(order, rnd)
    const seen = new Set<string>(), places = shuffle(topic.evs, rnd).filter((e) => placed(e) && !seen.has(e.cc) && seen.add(e.cc)).slice(0, need.match)
    return { order, mixed, places, right: shuffle(places, rnd), qs: makeQuestions(topic.evs, age, seed, need.quiz, learn.bank) }
  }, [topic, age, seed]) // eslint-disable-line
  // older pupils also work with the evidence
  const focus = useMemo(() => sample(topic.evs, 2, seeded(seed + 7)), [topic, seed])
  const { data, error, retry } = useData(() => Promise.all(focus.map((e) => loadDetail(e.id))))
  // a sheet that asks about evidence is not printed before the evidence is on it
  useEffect(() => { onReady(!!data); return () => onReady(false) }, [data]) // eslint-disable-line
  return (
    <div className="papers">
      {error && <p role="alert" className="noprint">Part of the worksheet did not load. <button type="button" className="link" onClick={retry}>Try again</button></p>}
      <Plan topic={topic} age={age} link={link} evs={w.order} lesson={lesson} units={learn.units.filter((u) => id && u.keys.includes('j.' + id))} />
      <Work topic={topic} age={age} w={w} focus={focus} data={data} voice={voice} v={v} lesson={lesson} />
      {answers && <article className="paper">
        <p className="phd">Answers</p><h2>{topic.title}</h2>
        <h3>1. In order</h3><ol>{w.order.map((e) => <li key={e.id}><b>{LETTERS[w.mixed.indexOf(e)]}</b> {e.t}, {formatYear(e.y, e.a)}</li>)}</ol>
        {w.places.length > 2 && <><h3>2. Where in the world</h3><p>{w.places.map((e, i) => `${i + 1}: ${LETTERS[w.right.indexOf(e)]} ${countryName(e.cc)}`).join('. ')}.</p></>}
        <h3>3. Questions</h3><ol>{w.qs.map((q) => <li key={q.question}><b>{q.options[q.correctIndex]}</b>. {q.explanation}</li>)}</ol>
        {v && <><h3>{TASK[age]} Words from the time</h3><p>{v.key}</p></>}
        <p className="small">Dates marked “about” are estimates. Accept any reasonable argument in the open questions, as long as pupils give a reason.</p>
      </article>}
    </div>
  )
}

/** The number of the source task on the worksheet. */
const TASK = { a: '', b: '5.', c: '6.' }
function Plan({ topic, age, link, evs, lesson, units }: { topic: Topic; age: Age; link: string; evs: Ev[]; lesson?: Lesson; units: Unit[] }) {
  const small = age === 'a', old = age === 'c', first = evs[0], last = evs.at(-1)!
  const steps: [number, string][] = [
    [5, small ? `Show the picture of “${first.t}”. What do you see? How long ago might it be?` : `Write the big question on the board. Everyone notes a first answer in one sentence. Keep it for the end.`],
    [15, `Open the topic in the atlas on the big screen${topic.link ? ' and go through the stops together' : ''}. ${small ? 'Set the reading age in the menu to 7 to 10 and let pupils find each place on the globe.' : 'Pause at each stop: what changed, and for whom?'}`],
    [15, small ? 'Pupils do tasks 1 to 3 in pairs. Cut out the boxes of task 1 if they like to move things.' : 'Pupils do tasks 1 to 3 alone, then compare in pairs.'],
    [old ? 15 : 10, old ? 'Task 4 in groups of three: each group presents one source, what it can tell us and what it cannot.' : 'Task 4, then two or three pupils share their answer.'],
    [5, 'Take the quiz with the link below, in teams or alone.' + (small ? '' : ' Go back to the first answers. Who would change theirs?')],
  ]
  return (
    <article className="paper">
      <p className="phd">Lesson plan <span>{AGES[age]}, about {steps.reduce((s, x) => s + x[0], 0)} minutes</span></p>
      <h2>{topic.title}</h2>
      <p className="big">{topic.question}</p>
      {lesson && <><h3>The idea to take home</h3><p>{lesson.idea}</p></>}
      {lesson?.care && <p className="carenote"><b>Take care.</b> {lesson.care}</p>}
      <h3>By the end pupils can</h3>
      <ul><li>put {evs.length} events from {formatYear(first.y, first.a)} to {formatYear(last.y, last.a)} in order</li><li>{small ? 'find some of the places on a globe' : 'explain how one event helped to cause another'}</li><li>{old ? 'say how strong the evidence for an event is, and why' : small ? 'tell one of the stories in their own words' : 'say how we know about the past'}</li></ul>
      <h3>You need</h3><p>A screen with the atlas, one worksheet each{small ? ', coloured pencils and scissors' : ' and pens'}.</p>
      <h3>Steps</h3><table><tbody>{steps.map(([m, t]) => <tr key={t}><th>{m} min</th><td>{t}</td></tr>)}</tbody></table>
      {lesson && <><h3>A common mistake</h3><table><tbody><tr><th>Pupils may say</th><td>{lesson.myth[0]}</td></tr><tr><th>What we know</th><td>{lesson.myth[1]}</td></tr></tbody></table><h3>Something to do</h3><p>{lesson.make}</p>{lesson.words.length > 0 && <><h3>Words to explain</h3><ul>{lesson.words.map(([a, b]) => <li key={a}><b>{a}:</b> {b}</li>)}</ul></>}</>}
      <h3>To talk about</h3>
      <ul>{lesson && <li>{lesson.talk}</li>}{(small ? ['Which of these would you have liked to see?', 'What did people not have then that you have today?', 'Who is missing from the stories?'] : ['Who gained from these events, and who lost?', 'Which event mattered most? What would be different without it?', old ? 'Whose voices are missing from the sources, and why?' : 'Could it have happened somewhere else?']).map((q) => <li key={q}>{q}</li>)}</ul>
      {units.length > 0 && <p className="small">Fits: {units.map((u) => `${u.frame}, ${u.stage}, “${u.title}”`).join('; ')}. The matching is ours and not official.</p>}
      <p className="small">Quiz: {link}</p>
    </article>
  )
}

function Work({ topic, age, w, focus, data, voice, v, lesson }: { voice?: Ev; v?: Voice; lesson?: Lesson; topic: Topic; age: Age; w: { mixed: Ev[]; places: Ev[]; right: Ev[]; qs: Question[] }; focus: Ev[]; data: (Detail | undefined)[] | null }) {
  return (
    <article className="paper">
      <p className="phd">Worksheet <span>Name: ______________________ Date: ____________</span></p>
      <h2>{topic.title}</h2>
      <section><h3>1. Put these in order</h3><p>Write 1 next to the oldest event, 2 next to the one after it, and so on.</p>
        <ul className="cut">{w.mixed.map((e, i) => <li key={e.id}><Pic ev={e} thumb /><span><b>{LETTERS[i]}</b> {e.t}</span><i className="box" /></li>)}</ul></section>
      {w.places.length > 2 && <section><h3>2. Where in the world?</h3><p>Draw a line from each event to the country where it happened. We use today’s countries.</p>
        <div className="match"><ul>{w.places.map((e, i) => <li key={e.id}><b>{i + 1}</b> {e.t}</li>)}</ul><ul>{w.right.map((e, i) => <li key={e.id}><b>{LETTERS[i]}</b> {countryName(e.cc)}</li>)}</ul></div></section>}
      <section><h3>3. Choose the right answer</h3><ol className="mc">{w.qs.map((q) => <li key={q.question}>{q.question}<ul>{q.options.map((o) => <li key={o}><i className="ring" />{o}</li>)}</ul></li>)}</ol></section>
      {age === 'a' ? <section><h3>4. Draw one of the stories</h3><p>Which one did you like best? Draw it, then write one sentence about it.</p><div className="draw-box" />{LINES(2)}</section>
        : age === 'b' ? <section><h3>4. Before and after</h3><p>Choose one event. What was life like before it, and what changed afterwards?</p><p>Event: ______________________________</p>{LINES(6)}</section>
          : <section><h3>4. How do we know?</h3><p>For each event: what can this evidence tell us, and what can it not tell us?</p>{focus.map((e, i) => <div key={e.id}><p><b>{e.t}, {formatYear(e.y, e.a)}.</b> {data?.[i]?.evidence}</p>{LINES(3)}</div>)}
            <h3>5. Your view</h3><p>{topic.question} Answer in a short essay on the back. Use at least three events from task 1 as evidence, and mention one that does not fit your answer.</p></section>}
      {v && voice && <section><h3>{TASK[age]} Words from the time</h3><p>{voice.t}, {formatYear(voice.y, voice.a)}</p><blockquote>{v.text}</blockquote><p className="small tight">{v.who}. {v.note}.</p><p><b>{v.ask}</b></p>{LINES(4)}</section>}
      {lesson && age === 'a' && <section><h3>5. Try it</h3><p>{lesson.make}</p></section>}
    </article>
  )
}

/** The page behind a shared link. */
export function SharedQuiz({ k, age, seed }: { k: string; age: string; seed: string }) {
  const a: Age = age in AGES ? (age as Age) : 'b', topic = topicOf(k, a) ?? topicOf(k), n = a === 'a' ? 6 : 10, { data, error } = useData(loadLessons), [round, setRound] = useState(0)
  const qs = useMemo(() => (topic && (data || error) ? makeQuestions(topic.evs, a, +seed || 1, n, data?.bank) : null), [k, a, seed, data, error]) // eslint-disable-line
  if (!topic || qs?.length === 0) return <div className="wrap quizpage"><h1>This quiz link is not complete</h1><p className="lead">Ask for the link again, or make a new quiz.</p><div className="acts"><button type="button" className="btn main" onClick={() => go('class')}>Make a quiz</button></div></div>
  if (!qs) return <p className="loading" role="status">Loading questions</p>
  // the stories behind the quiz open in a form that suits the class
  const read = () => { set({ age: FROM[a] }); go(topic.link) }
  return <div className="wrap quizpage"><Round key={round} title={topic.title} qs={qs}>{() => <><p>{AGES[a]}. Show this page to your teacher, or try again.</p><div className="acts center"><button type="button" className="btn main" onClick={() => setRound(round + 1)}>Try again</button>{topic.link && <button type="button" className="btn" onClick={read}>Read the stories</button>}</div></>}</Round></div>
}
