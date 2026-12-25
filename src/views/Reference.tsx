import { useState } from 'react'
import { countries, events, loadCredits, loadPlay, eventById } from '../lib/data'
import { useData } from '../ui/bits'

export default function Reference({ tab }: { tab: string }) { return tab === 'about' ? <About /> : <Glossary /> }
function Glossary() {
  const { data, error, retry } = useData(loadPlay), [q, setQ] = useState(''), [cat, setCat] = useState('')
  const all = data?.glossary ?? [], cats = [...new Set(all.map((g) => g.category))]
  const list = all.filter((g) => (!cat || g.category === cat) && (!q || (g.term + g.simple).toLowerCase().includes(q.toLowerCase()))).sort((a, b) => a.term.localeCompare(b.term))
  return (
    <div className="wrap">
      <h1>Words worth knowing</h1>
      <p className="lead">Plain explanations of the big words in history. They are also underlined inside the stories.</p>
      {error && <p role="alert">The glossary did not load. <button type="button" className="link" onClick={retry}>Try again</button></p>}
      <div className="filters"><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a word" aria-label="Find a word" /><div className="chips" role="group" aria-label="Topic"><button type="button" aria-pressed={!cat} onClick={() => setCat('')}>All</button>{cats.map((c) => <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>{c.replace('&', 'and')}</button>)}</div></div>
      <dl className="gloss">{list.map((g) => <div key={g.id}><dt>{g.term}</dt><dd>{g.simple}<em>{g.example}</em></dd></div>)}</dl>
      {data && !list.length && <p>No word matches “{q}”.</p>}
      <p><a className="link" href="#/about">About this atlas, sources and image credits</a></p>
    </div>
  )
}
function About() {
  const { data } = useData(loadCredits)
  return (
    <div className="wrap prose">
      <h1>About this atlas</h1>
      <p className="lead">Chronos Atlas is a free, open source way to explore the history of the whole world.</p>
      <p>It holds {events.length} illustrated events and timelines for {countries.length} countries. The texts were written with the help of AI, and years were compared with Wikipedia by a script. Mistakes are still possible. That is why every story ends with “Check it yourself”, links to encyclopedias, museums, UNESCO, research papers, books or newspapers. Those links lead to further reading. They were not used line by line to write the text.</p>
      <h2>What to keep in mind</h2>
      <ul><li>Early dates are estimates. Anything marked “about” may be off by decades, centuries or, for the deep past, much more.</li><li>Historical borders were rarely sharp lines, and the maps are approximate. Modern maps show who controls the land in practice, which is not a judgement about who should.</li><li>Events are placed in the country that exists there today.</li></ul>
      <h2>Sources</h2>
      <ul><li>Historical borders: <a href="https://github.com/aourednik/historical-basemaps" target="_blank" rel="noreferrer">historical-basemaps</a> by André Ourednik, GPL-3.0, with corrected labels. Present-day borders: Natural Earth</li><li>Population, life expectancy and output: <a href="https://ourworldindata.org" target="_blank" rel="noreferrer">Our World in Data</a>, from HYDE, the UN, the Human Mortality Database and the Maddison Project, CC BY 4.0</li><li>Relief: <a href="https://www.naturalearthdata.com" target="_blank" rel="noreferrer">Natural Earth</a>, public domain. Satellite colour and night lights: NASA, public domain</li><li>Pictures: <a href="https://commons.wikimedia.org" target="_blank" rel="noreferrer">Wikimedia Commons</a>, credited below and next to each story. Archive films are streamed from there too</li><li>Further reading: chosen by a script from <a href="https://www.wikidata.org" target="_blank" rel="noreferrer">Wikidata</a> identifiers and from the references of the matching Wikipedia article, with a few added by hand</li><li>Sound: made live in your browser, no recordings</li></ul>
      <h2>Image credits</h2>
      <ul className="credits">{data?.map(([id, by, license, page]) => <li key={id}><a href={page} target="_blank" rel="noreferrer">{eventById.get(id)?.t}</a>: {by || 'unknown author'}, {license}</li>)}</ul>
    </div>
  )
}
