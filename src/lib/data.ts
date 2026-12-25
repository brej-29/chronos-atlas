import raw from '../data/core.json'
import { shardOf } from './shard.ts'

export type Domain = 'power' | 'science' | 'arts' | 'trade' | 'people' | 'nature'
export type Region = 'americas' | 'europe' | 'africa' | 'mideast' | 'southasia' | 'eastasia' | 'pacific'
export type Ev = { id: string; y: number; a?: 1; d: Domain; cc: string; r: Region; lat: number; lon: number; p: string; t: string; s: string; i?: 1; /** youngest age we suggest */ m?: 11 | 14; /** no single country: a world war, the Moon, the internet */ w?: 1 }
export type Era = { id: string; name: string; start: number; end: number; weight: number; pattern: string; pigment: string; pigmentNote: string; blurb: string }
export type Journey = { id: string; domain: Domain; title: string; question: string; stops: string[]; bridges?: Record<string, string> }
export type Milestone = [year: number, text: string, approx: 0 | 1]
export type Country = { cc: string; n: string; r: Region; num: string | null; cap: string; ll: [number, number]; area: number; langs: string[]; tag: string; ms: Milestone[]; i?: 1 }
export type Route = { id: string; title: string; domain: Domain; start: number; end: number; story: string; carried?: string; paths: [number, number][][] }
export type Series = [number, number][]
export type Credit = { title?: string; artist?: string; license?: string; licenseUrl?: string; page?: string }
export type Film = { src: string; poster: string; secs: number; text: string; by: string; license: string; page: string }
export type Show = { id: string; domain: Domain; title: string; question: string; routes: string[]; after: string; points: [year: number, lat: number, lon: number, label: string, event?: string][]; steps: [year: number, lat: number, lon: number, dist: number, text: string][] }
export type Kind = 'time' | 'museum' | 'reference' | 'research' | 'book' | 'news'
/** Words from the time itself. `ask` is for the reader, `key` is what a good answer says. */
export type Voice = { who: string; text: string; ask: string; key: string; link: string; note: string }
export type Detail = {
  sources?: [title: string, url: string, kind: Kind][]; film?: Film; young?: string[]; care?: string
  story?: string[]; why?: string[]; kid?: string; fun?: string; evidence?: string; figures?: { name: string; role: string }[]; wiki: string; img?: Credit
  books?: { title: string; author: string; year: string; note: string }[]
  chain?: { cause: string; turn: string; ripple: string; from?: string; to?: string }
  life?: { persona: string; scene: string; tools: string; food: string; hope: string }
}
export type Quiz = { question: string; options: string[]; correctIndex: number; explanation: string }
export type Bank = Record<string, Quiz & { skill: string }>
export type Lesson = { care?: string; idea: string; myth: [wrong: string, right: string]; make: string; talk: string; qs: string[]; words: [term: string, meaning: string][] }
export type Faq = { q: string; also: string; a: string; evs: string[] }
export type Unit = { frame: string; stage: string; title: string; url: string; keys: string[] }
export type Lessons = { lessons: Record<string, Lesson>; bank: Bank; units: Unit[]; faq: Faq[]; voices: Record<string, Voice> }
export type CountryDetail = {
  pop?: Series; lifeExp?: Series; gdp?: Series; life?: { eraBadge: string; persona: string; scene: string }[]; rulers?: [number, string | null][]; img?: Credit; overview?: string[]; facts?: Record<string, string>
  eras?: { period: string; title: string; narrative: string; keyMoment: string }[]; pillars?: Record<string, string>; figures?: { name: string; role: string }[]
  quiz?: Quiz; books?: Detail['books']
}
type Side = { name: string; countryId: string; eventId: string; governance: string; scienceAndTech: string; economyAndTrade: string; dailyLife: string }
export type Play = {
  cases: { id: string; event: string; title: string; lat: number; lon: number; year: number; level: string; clues: string[]; debrief: string }[]
  snapshots: { id: string; title: string; yearLabel: string; year: number; questionForStudents: string; sharedConnection: string; left: Side; right: Side; keyTakeaway: string }[]
  pairs: { a: string; b: string; hook: string }[]
  glossary: { id: string; term: string; matches: string[]; category: string; simple: string; whyStudentsCare: string; example: string }[]
}

const core = raw as unknown as {
  events: Ev[]; eras: Era[]; threads: Journey[]; journeys: Journey[]; countries: Country[]; routes: Route[]; shows: Show[]; borderYears: number[]
  pop: { years: number[]; world: number[]; regions: Record<Region, number[]> }
}
export const { events, eras, threads, journeys, countries, routes, shows, borderYears, pop } = core
export const eventById = new Map(events.map((e) => [e.id, e]))
export const countryByCc = new Map(countries.map((c) => [c.cc, c]))
export const journeyById = new Map([...threads, ...journeys].map((j) => [j.id, j]))
export const threadsOf = (id: string) => threads.filter((t) => t.stops.includes(id))
export const countryName = (cc: string) => countryByCc.get(cc)?.n ?? ({ AQ: 'Antarctica', GI: 'Gibraltar', GL: 'Greenland', PF: 'French Polynesia', GF: 'French Guiana' } as Record<string, string>)[cc] ?? cc

export const DOMAINS: Record<Domain, string> = { power: 'Power', science: 'Science', arts: 'Arts', trade: 'Trade', people: 'People', nature: 'Planet' }
export const REGIONS: Record<Region, string> = { americas: 'Americas', europe: 'Europe', africa: 'Africa', mideast: 'Middle East', southasia: 'South and Central Asia', eastasia: 'East Asia', pacific: 'Southeast Asia and Pacific' }
export const REGION_IDS = Object.keys(REGIONS) as Region[]

const cache = new Map<string, Promise<unknown>>()
export function load<T>(file: string): Promise<T> {
  if (!cache.has(file)) cache.set(file, fetch(`./${file}`).then((r) => { if (!r.ok) throw new Error(`${file}: ${r.status}`); return r.json() }).catch((e) => { cache.delete(file); throw e }))
  return cache.get(file) as Promise<T>
}
export const showById = new Map(shows.map((s) => [s.id, s]))
export const loadDetail = (id: string) => load<Record<string, Detail>>(`data/d/${shardOf(id)}.json`).then((d) => d[id] as Detail | undefined)
export const loadCredits = () => load<[id: string, artist: string, license: string, page: string][]>('data/credits.json')
export const loadCountryDetails = () => load<Record<string, CountryDetail>>('data/countries.json')
export const loadLessons = () => load<Lessons>('data/lessons.json')
export const loadPlay = () => load<Play>('data/play.json')
