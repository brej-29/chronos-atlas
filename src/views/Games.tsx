import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { countryName, countries, events, loadCountryDetails, loadLessons, REGION_IDS, type Bank, type Ev, type Quiz } from '../lib/data'
import { formatYear } from '../lib/time'
import { fits, get, go, set } from '../lib/store'
import { Pic, useData } from '../ui/bits'
import { Round } from '../ui/Round'
import { apart, fromBank, placed, shuffle, storyOf, type Question } from '../lib/quiz'
import { eventById } from '../lib/data'

export const record = (key: string, score: number) => { const { best } = get(); if (score > (best[key] ?? 0)) set({ best: { ...best, [key]: score } }) }

export default function Games({ game }: { game?: string }) { return game === 'quiz' ? <QuickQuiz /> : <Order /> }

function Order() {
  const pool = useMemo(() => shuffle(events.filter((e) => fits(e) && (e.y > -4e6 || Math.random() < 0.3))), []) // eslint-disable-line
  const [n, setN] = useState(2), [line, setLine] = useState<Ev[]>([pool[0]]), [lives, setLives] = useState(3), [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null), [round, setRound] = useState(0)
  const card = pool[(n - 1 + round * 40) % pool.length], [score, setScore] = useState(0), over = lives === 0
  const place = (i: number) => {
    const ok = (i === 0 || line[i - 1].y <= card.y) && (i === line.length || line[i].y >= card.y)
    const next = [...line, card].sort((a, b) => a.y - b.y)
    setLine(next); setN(n + 1); setMsg({ ok, text: `${card.t}: ${formatYear(card.y, card.a)}` })
    if (ok) { setScore(score + 1); record('order', score + 1) } else setLives(lives - 1)
  }
  const again = () => { setRound(round + 1); setLine([pool[(round + 1) * 40 % pool.length]]); setN(2); setLives(3); setScore(0); setMsg(null) }
  return (
    <div className="wrap order">
      <div className="ghead"><h1>Put it in order</h1><p><b>{score}</b> right, <b>{lives}</b> {lives === 1 ? 'try' : 'tries'} left</p><button type="button" className="btn quiet" onClick={() => go('learn')}>Leave game</button></div>
      {over ? <div className="done" role="status"><h2>You placed {score} {score === 1 ? 'event' : 'events'} right</h2><p>{msg?.text}</p><button type="button" className="btn main" onClick={again}>Play again</button></div>
        : <AnimatePresence mode="popLayout"><motion.div key={card.id} className="draw" initial={{ opacity: 0, y: -24, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.12 } }}><Pic ev={card} /><div><p>When did this happen?</p><h2>{card.t}</h2><p>{card.p}</p></div></motion.div></AnimatePresence>}
      <p className="verdict" role="status" data-ok={msg?.ok}>{!over && (msg ? `${msg.ok ? 'Yes. ' : 'Not there. '}${msg.text}` : 'Choose a gap in the line below. Earlier is on the left.')}</p>
      <div className="line">{line.map((e, i) => <motion.div layout key={e.id} className="slotpair">{!over && <button type="button" className="slot" aria-label={i ? `Place between ${line[i - 1].t} and ${e.t}` : `Place before ${e.t}`} onClick={() => place(i)}>+</button>}<motion.button type="button" className="ocard" data-new={msg && e === line.find((x) => msg.text.startsWith(x.t)) ? (msg.ok ? 'ok' : 'no') : undefined} onClick={() => over && go(`e/${e.id}`)} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}><Pic ev={e} thumb /><b>{formatYear(e.y, e.a)}</b><span>{e.t}</span></motion.button></motion.div>)}{!over && <button type="button" className="slot" aria-label={`Place after ${line.at(-1)!.t}`} onClick={() => place(line.length)}>+</button>}</div>
    </div>
  )
}

function makeQuiz(nations: Quiz[], bank: Bank): Question[] {
  const pics = shuffle(events.filter((e) => e.i && fits(e))), out: Question[] = []
  const opts = (right: string, wrong: string[]) => { const options = shuffle([right, ...shuffle([...new Set(wrong)].filter((w) => w !== right)).slice(0, 3)]); return { options, correctIndex: options.indexOf(right) } }
  for (const e of pics.filter(placed).slice(0, 2)) out.push({ ev: e, question: `In which country today did this happen? ${e.t}`, ...opts(countryName(e.cc), countries.filter((c) => c.r === e.r).map((c) => c.n)), explanation: e.s })
  for (let i = 3; out.length < 4 && i < pics.length - 1; i += 2) { const [a, b] = [pics[i], pics[i + 1]]; if (!apart(a, b)) continue; const f = a.y < b.y ? a : b; out.push({ question: 'Which of these came first?', ...opts(f.t, [f === a ? b.t : a.t]), explanation: `${a.t}: ${formatYear(a.y, a.a)}. ${b.t}: ${formatYear(b.y, b.a)}.` }) }
  const r = REGION_IDS[Math.floor(Math.random() * REGION_IDS.length)], cs = shuffle(countries.filter((c) => c.r === r)).slice(0, 4)
  out.push({ question: `Which country is this? ${cs[0].tag}`, ...opts(cs[0].n, cs.slice(1).map((c) => c.n)), explanation: `${cs[0].n}: ${cs[0].ms.at(-1)![1]} (${formatYear(cs[0].ms.at(-1)![0])}).` })
  const why = fromBank(bank, shuffle(Object.keys(bank).filter((k) => fits(eventById.get(storyOf(k))!)))).slice(0, 4)
  return shuffle([...out, ...why, ...shuffle(nations).slice(0, 9 - out.length - why.length + 1)])
}
function QuickQuiz() {
  const { data, error } = useData(() => Promise.all([loadCountryDetails(), loadLessons()])), [seed, setSeed] = useState(0)
  const qs = useMemo(() => (data || error ? makeQuiz(Object.values(data?.[0] ?? {}).flatMap((d) => (d.quiz ? [d.quiz] : [])), data?.[1].bank ?? {}) : null), [data, error, seed])
  if (!qs) return <p className="loading" role="status">Loading questions</p>
  const end = (score: number) => record('quiz', score)
  return <div className="wrap quizpage"><Round key={seed} title="Quick quiz" qs={qs} onEnd={end} leave={<button type="button" className="btn quiet" onClick={() => go('learn')}>Leave game</button>}>{(score) => <><p>{score === qs.length ? 'Perfect. Ten out of ten.' : score > 6 ? 'Strong work. Ten new questions are ready when you are.' : 'Every wrong answer is something new you now know.'}</p><button type="button" className="btn main" onClick={() => setSeed(seed + 1)}>Play again</button></>}</Round></div>
}
