import { DOMAINS, eventById, journeys, threads, type Domain, type Journey } from '../lib/data'
import { formatYear } from '../lib/time'
import { go, useStore } from '../lib/store'
import { DomainIcon, Pic } from '../ui/bits'

export default function Journeys() {
  return (
    <div className="wrap">
      <h1>Journeys through time</h1>
      <p className="lead">Pick a question. The globe flies you from stop to stop, in order.</p>
      <h2>How everything evolved</h2>
      <p>One idea, followed from its first spark to today.</p>
      {(Object.keys(DOMAINS) as Domain[]).map((d) => <section key={d} className="jgroup"><h3><DomainIcon d={d} size={20} />{DOMAINS[d]}</h3><div className="jgrid">{threads.filter((t) => t.domain === d).map((j) => <Card key={j.id} j={j} />)}</div></section>)}
      <h2>Turning points</h2>
      <p>Shorter tours of one age or one part of the world, most with a question at the end.</p>
      <div className="jgrid">{journeys.map((j) => <Card key={j.id} j={j} />)}</div>
    </div>
  )
}
function Card({ j }: { j: Journey }) {
  const done = useStore((s) => s.done.includes(j.id)), stops = j.stops.map((id) => eventById.get(id)!), pics = stops.filter((s) => s.i)
  const show = [0, 0.34, 0.67, 1].map((f) => pics[Math.round(f * (pics.length - 1))]).filter((x, i, a) => x && a.indexOf(x) === i)
  return (
    <button type="button" className="jcard" onClick={() => go(`j/${j.id}/0`)}>
      <span className="strip">{(show.length ? show : stops.slice(0, 4)).map((e) => <Pic key={e.id} ev={e} />)}</span>
      <strong>{j.title}</strong><span>{j.question}</span>
      <small>{j.stops.length} stops, {formatYear(stops[0].y)} to {formatYear(stops.at(-1)!.y)}{done && <b> Finished</b>}</small>
    </button>
  )
}
