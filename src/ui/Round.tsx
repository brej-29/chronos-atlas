import { useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { eventById } from '../lib/data'
import { SKILLS, storyOf, type Question } from '../lib/quiz'
import { toggle } from '../lib/store'
import { Pic, QuizCard } from './bits'

/** One question after another. Ends with the score and with the answers worth reading again. */
export function Round({ title, qs, leave, onEnd, children }: { title?: string; qs: Question[]; leave?: ReactNode; onEnd?: (score: number) => void; children: (score: number, again: () => void) => ReactNode }) {
  const [i, setI] = useState(0), [score, setScore] = useState(0), [answered, setAnswered] = useState(false), [missed, setMissed] = useState<Question[]>([]), q = qs[i]
  const answer = (ok: boolean) => { setAnswered(true); if (ok) { setScore(score + 1); if (q.key) toggle('learned', q.key, true) } else setMissed([...missed, q]) }
  const next = () => { setAnswered(false); if (i + 1 === qs.length) onEnd?.(score); setI(i + 1) }
  const again = () => { setI(0); setScore(0); setMissed([]) }
  return <>
    <div className="ghead">{title && <h1>{title}</h1>}<p><b>{score}</b> right{q && <>, question <b>{i + 1}</b> of {qs.length}</>}</p>{leave}</div>
    {q ? <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
      {q.ev && <Pic ev={q.ev} eager />}{q.skill && <p className="skill">{SKILLS[q.skill]}</p>}
      <QuizCard q={q} onDone={answer} />
      {answered && <button type="button" className="btn main" autoFocus onClick={next}>{i + 1 === qs.length ? 'See your score' : 'Next question'}</button>}
    </motion.div>
      : <div className="done" role="status"><h2>{score} out of {qs.length}</h2>{children(score, again)}
        {missed.length > 0 && <div className="missed"><h3>Worth reading again</h3><ul>{missed.map((m) => { const ev = m.key ? eventById.get(storyOf(m.key)) : m.ev; return <li key={m.question}><b>{m.question}</b><p>{m.options[m.correctIndex]}. {m.explanation}</p>{ev && <a className="link" href={`#/e/${ev.id}`}>{ev.t}</a>}</li> })}</ul></div>}
      </div>}
  </>
}
