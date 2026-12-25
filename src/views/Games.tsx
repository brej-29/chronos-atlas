import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { countryName, countries, events, loadCountryDetails, REGION_IDS, type Ev, type Quiz } from '../lib/data'
import { formatYear } from '../lib/time'
import { get, go, set, toggle, useStore } from '../lib/store'
import { Pic, QuizCard, useData } from '../ui/bits'
import { shuffle } from '../lib/quiz'

export const record = (key: string, score: number) => { const { best } = get(); if (score > (best[key] ?? 0)) set({ best: { ...best, [key]: score } }) }

export default function Games({ game }: { game?: string }) {
  const best = useStore((s) => s.best)
  if (game === 'order') return <Order />
  if (game === 'quiz') return <QuickQuiz />
  const list = [
    ['play/order', 'Put it in order', 'Was the wheel older than the flute? Slot each event into the right place on a growing timeline.', 'order', 'wheel bone-flute coins hangul-korea'],
    ['play/detective', 'Time detective', 'Read three clues about a mystery event, then click the globe where you think it happened.', 'detective', 'antikythera moai nazca great-zimbabwe'],
    ['play/quiz', 'Quick quiz', 'Ten questions made fresh every time from across the whole atlas.', 'quiz', 'tutankhamun leonardo zheng-he gagarin'],
  ] as const
  return (
    <div className="wrap">
      <h1>Play with history</h1>
      <p className="lead">Three games that use every corner of the atlas.</p>
      <div className="ggrid">{list.map(([to, name, text, key, pics]) => <button key={to} type="button" className="jcard game" onClick={() => go(to)}><span className="strip">{pics.split(' ').map((id) => events.find((e) => e.id === id)).filter((e): e is Ev => !!e).map((e) => <Pic key={e.id} ev={e} />)}</span><strong>{name}</strong><span>{text}</span><small>{best[key] ? `Your best: ${best[key]}` : 'Not played yet'}</small></button>)}</div>
      <h2>For teachers</h2>
      <p>Lesson plans, worksheets to print and quiz links for the whole class.</p>
      <div className="acts"><button type="button" className="btn main" onClick={() => go('class')}>Open the classroom</button></div>
    </div>
  )
}

function Order() {
  const pool = useMemo(() => shuffle(events.filter((e) => e.y > -4e6 || Math.random() < 0.3)), []) // eslint-disable-line
  const [n, setN] = useState(2), [line, setLine] = useState<Ev[]>([pool[0]]), [lives, setLives] = useState(3), [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null), [round, setRound] = useState(0)
  const card = pool[(n - 1 + round * 40) % pool.length], score = line.length - 1, over = lives === 0
  const place = (i: number) => {
    const ok = (i === 0 || line[i - 1].y <= card.y) && (i === line.length || line[i].y >= card.y)
    const next = [...line, card].sort((a, b) => a.y - b.y)
    setLine(next); setN(n + 1); setMsg({ ok, text: `${card.t}: ${formatYear(card.y, card.a)}` })
    if (!ok) { setLives(lives - 1); if (lives === 1) record('order', score) } else record('order', score + 1)
  }
  const again = () => { setRound(round + 1); setLine([pool[(round + 1) * 40 % pool.length]]); setN(2); setLives(3); setMsg(null) }
  return (
    <div className="wrap order">
      <div className="ghead"><h1>Put it in order</h1><p><b>{score}</b> placed, <b>{lives}</b> {lives === 1 ? 'try' : 'tries'} left</p><button type="button" className="btn quiet" onClick={() => go('play')}>Leave game</button></div>
      {over ? <div className="done" role="status"><h2>You placed {score} {score === 1 ? 'event' : 'events'}</h2><p>{msg?.text}</p><button type="button" className="btn main" onClick={again}>Play again</button></div>
        : <AnimatePresence mode="popLayout"><motion.div key={card.id} className="draw" initial={{ opacity: 0, y: -24, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12 } }}><Pic ev={card} /><div><p>When did this happen?</p><h2>{card.t}</h2><p>{card.p}</p></div></motion.div></AnimatePresence>}
      <p className="verdict" role="status" data-ok={msg?.ok}>{!over && (msg ? `${msg.ok ? 'Yes. ' : 'Not there. '}${msg.text}` : 'Choose a gap in the line below. Earlier is on the left.')}</p>
      <div className="line">{line.map((e, i) => <motion.div layout key={e.id} className="slotpair">{!over && <button type="button" className="slot" aria-label={i ? `Place between ${line[i - 1].t} and ${e.t}` : `Place before ${e.t}`} onClick={() => place(i)}>+</button>}<motion.button type="button" className="ocard" data-new={msg && e === line.find((x) => msg.text.startsWith(x.t)) ? (msg.ok ? 'ok' : 'no') : undefined} onClick={() => over && go(`e/${e.id}`)} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}><Pic ev={e} thumb /><b>{formatYear(e.y, e.a)}</b><span>{e.t}</span></motion.button></motion.div>)}{!over && <button type="button" className="slot" aria-label={`Place after ${line.at(-1)!.t}`} onClick={() => place(line.length)}>+</button>}</div>
    </div>
  )
}

function makeQuiz(nations: Quiz[]): (Quiz & { ev?: Ev })[] {
  const pics = shuffle(events.filter((e) => e.i)), out: (Quiz & { ev?: Ev })[] = []
  const opts = (right: string, wrong: string[]) => { const options = shuffle([right, ...shuffle([...new Set(wrong)].filter((w) => w !== right)).slice(0, 3)]); return { options, correctIndex: options.indexOf(right), badgeTitle: '' } }
  for (const e of pics.slice(0, 3)) out.push({ ev: e, question: `In which country today did this happen? ${e.t}`, ...opts(countryName(e.cc), countries.filter((c) => c.r === e.r).map((c) => c.n)), explanation: e.s })
  for (let i = 3; out.length < 6 && i < pics.length - 1; i += 2) { const [a, b] = [pics[i], pics[i + 1]]; if (Math.abs(a.y - b.y) < 60) continue; const f = a.y < b.y ? a : b; out.push({ question: 'Which of these came first?', ...opts(f.t, [f === a ? b.t : a.t]), explanation: `${a.t}: ${formatYear(a.y, a.a)}. ${b.t}: ${formatYear(b.y, b.a)}.` }) }
  const r = REGION_IDS[Math.floor(Math.random() * REGION_IDS.length)], cs = shuffle(countries.filter((c) => c.r === r)).slice(0, 4)
  out.push({ question: `Which country is this? ${cs[0].tag}`, ...opts(cs[0].n, cs.slice(1).map((c) => c.n)), explanation: `${cs[0].n}: ${cs[0].ms.at(-1)![1]} (${formatYear(cs[0].ms.at(-1)![0])}).` })
  return shuffle([...out, ...shuffle(nations).slice(0, 3)])
}
function QuickQuiz() {
  const { data, error } = useData(loadCountryDetails), [seed, setSeed] = useState(0), [i, setI] = useState(0), [score, setScore] = useState(0), [answered, setAnswered] = useState(false)
  const qs = useMemo(() => (data || error ? makeQuiz(Object.values(data ?? {}).flatMap((d) => (d.quiz ? [d.quiz] : []))) : null), [data, error, seed])
  if (!qs) return <p className="loading" role="status">Loading questions</p>
  const next = () => { setAnswered(false); if (i + 1 === qs.length) { record('quiz', score); if (score === qs.length) toggle('done', 'perfect-quiz', true) } setI(i + 1) }
  return (
    <div className="wrap quizpage">
      <div className="ghead"><h1>Quick quiz</h1><p><b>{score}</b> right{i < qs.length && <>, question <b>{i + 1}</b> of {qs.length}</>}</p><button type="button" className="btn quiet" onClick={() => go('play')}>Leave game</button></div>
      {i < qs.length ? <motion.div key={seed + '-' + i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>{qs[i].ev && <Pic ev={qs[i].ev!} eager />}<QuizCard q={qs[i]} onDone={(ok) => { setAnswered(true); if (ok) setScore(score + 1) }} />{answered && <button type="button" className="btn main" autoFocus onClick={next}>{i + 1 === qs.length ? 'See your score' : 'Next question'}</button>}</motion.div>
        : <div className="done" role="status"><h2>{score} out of {qs.length}</h2><p>{score === qs.length ? 'Perfect. A new stamp is in your passport.' : score > 6 ? 'Strong work. Ten new questions are ready when you are.' : 'Every wrong answer is something new you now know.'}</p><button type="button" className="btn main" onClick={() => { setSeed(seed + 1); setI(0); setScore(0) }}>Play again</button></div>}
    </div>
  )
}
