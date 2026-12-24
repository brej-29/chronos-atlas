import { countries, countryByCc, loadCountryDetails, loadPlay, type Country } from '../lib/data'
import { formatYear, eraAt } from '../lib/time'
import { THEMES } from '../lib/theme'
import { go, set } from '../lib/store'
import { Flag, fmtPeople, Trend, useData } from '../ui/bits'

const MY: Record<string, string> = { governance: 'Government', scienceAndTech: 'Science', economyAndTrade: 'Trade', dailyLife: 'Daily life' }
export default function Compare({ a = 'EG', b }: { a?: string; b?: string }) {
  const A = countryByCc.get(a) ?? countryByCc.get('EG')!, B = countryByCc.get(b ?? '') ?? countryByCc.get(A.cc === 'CN' ? 'EG' : 'CN')!
  const { data: play } = useData(loadPlay), { data } = useData(loadCountryDetails)
  const rows = [...A.ms.map((m) => ({ m, side: 0 })), ...B.ms.map((m) => ({ m, side: 1 }))].sort((x, y) => x.m[0] - y.m[0])
  const pick = (c: Country, side: 0 | 1) => <label className="pick"><Flag cc={c.cc} size={56} /><select value={c.cc} aria-label={side ? 'Second country' : 'First country'} onChange={(e) => go(side ? `compare/${A.cc}/${e.target.value}` : `compare/${e.target.value}/${B.cc}`)}>{countries.map((x) => <option key={x.cc} value={x.cc}>{x.n}</option>)}</select><span>{c.tag}</span></label>
  const charts = (cc: string) => { const d = data?.[cc]; return d && <div>{d.pop && <Trend data={d.pop} label="Population" fmt={fmtPeople} from={1500} />}{d.lifeExp && <Trend data={d.lifeExp} label="Life expectancy" fmt={(n) => `${n.toFixed(0)} years`} from={1950} />}{d.gdp && <Trend data={d.gdp} label="Output per person" fmt={(n) => `$${Math.round(n).toLocaleString('en')}`} from={1950} />}</div> }
  return (
    <div className="wrap">
      <h1>Two countries, one timeline</h1>
      <div className="picks">{pick(A, 0)}{pick(B, 1)}</div>
      {play && <div className="chips" role="group" aria-label="Ideas">{play.pairs.map((p) => <button key={p.a + p.b} type="button" aria-pressed={p.a === A.cc && p.b === B.cc} title={p.hook} onClick={() => go(`compare/${p.a}/${p.b}`)}>{countryByCc.get(p.a)!.n} and {countryByCc.get(p.b)!.n}</button>)}</div>}
      <ol className="duo">{rows.map(({ m, side }) => <li key={side + m[1] + m[0]} data-side={side} style={{ '--band': THEMES[eraAt(m[0]).id].core[0] } as React.CSSProperties}><small>{formatYear(m[0], m[2])}</small><span>{m[1]}</span></li>)}</ol>
      <h2>In numbers</h2><div className="two">{charts(A.cc)}{charts(B.cc)}</div>
      <p className="credit">Each chart has its own scale. Sources: HYDE, UN, Human Mortality Database and Maddison Project, via Our World in Data, CC BY 4.0.</p>
      <h2>Two worlds in the same year</h2>
      <p>What two great centres looked like at exactly the same time.</p>
      {play?.snapshots.map((s) => <details key={s.id} className="snap" onToggle={(e) => (e.target as HTMLDetailsElement).open && set({ year: s.year })}><summary><small>{s.yearLabel}</small>{s.title}</summary><p className="lead">{s.questionForStudents}</p>
        <div className="cmp"><span /><b>{s.left.name}</b><b>{s.right.name}</b>{Object.entries(MY).flatMap(([k, n]) => [<h4 key={k}>{n}</h4>, <p key={k + 'l'}>{(s.left as unknown as Record<string, string>)[k]}</p>, <p key={k + 'r'}>{(s.right as unknown as Record<string, string>)[k]}</p>])}</div><p className="key">{s.keyTakeaway}</p></details>)}
    </div>
  )
}
