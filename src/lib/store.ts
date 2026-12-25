import { useSyncExternalStore } from 'react'
import { DOMAINS, type Domain, type Ev } from './data.ts'

export type Reading = 7 | 11 | 14
export type Asked = { q: string; ev?: string }
type Saved = { visited: string[]; learned: string[]; saved: string[]; done: string[]; best: Record<string, number>; asked: Asked[]; age: Reading; sound: boolean; intro: boolean }
export type State = Saved & { year: number; playing: boolean; domains: Domain[]; borders: boolean; routes: boolean; path: string[]; toast: { text: string; k: number } | null }

const KEY = 'chronos-atlas-2', SHARED = 'chronos-shared'
const fresh: Saved = { visited: [], learned: [], saved: [], done: [], best: {}, asked: [], age: 11, sound: false, intro: true }
/** On a shared computer progress lives only until the tab is closed. */
export const isShared = () => { try { return !!localStorage.getItem(SHARED) } catch { return false } }
const box = () => (isShared() ? sessionStorage : localStorage)
function restore(): Saved {
  try { const { simple, ...old } = JSON.parse(box().getItem(KEY) || '{}'); return { ...fresh, ...(simple && { age: 7 }), ...old } } catch { return fresh }
}
// a damaged link must open the globe, not a blank page
const safe = (s: string) => { try { return decodeURIComponent(s) } catch { return '' } }
const parsePath = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(safe)

let state: State = { ...restore(), year: -2560, playing: false, domains: Object.keys(DOMAINS) as Domain[], borders: true, routes: true, path: parsePath(), toast: null }
const subs = new Set<() => void>()
const keep = () => { try { box().setItem(KEY, JSON.stringify(Object.fromEntries(Object.keys(fresh).map((k) => [k, state[k as keyof Saved]])))) } catch { /* private mode: progress lasts for this visit */ } }
export const get = () => state
export function set(p: Partial<State>) {
  state = { ...state, ...p }
  if (Object.keys(p).some((k) => k in fresh)) keep()
  subs.forEach((f) => f())
}
export const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const useStore = <T,>(sel: (s: State) => T): T => useSyncExternalStore(subscribe, () => sel(state))
/** A clean start for the next pupil. */
export const forget = () => { try { box().removeItem(KEY) } catch { /* nothing was stored */ } set({ ...fresh, intro: false }) }
export function setShared(on: boolean) { try { if (on) { localStorage.removeItem(KEY); localStorage.setItem(SHARED, '1') } else localStorage.removeItem(SHARED) } catch { /* private mode */ } keep(); subs.forEach((f) => f()) }

addEventListener('hashchange', () => set({ path: parsePath() }))
export const go = (path: string) => { location.hash = '/' + path }

export const toggle = (key: 'visited' | 'learned' | 'saved' | 'done', id: string, on?: boolean) => {
  const has = state[key].includes(id)
  if (on === has) return
  set({ [key]: has ? state[key].filter((x) => x !== id) : [...state[key], id] })
}
/** Whether the atlas may choose this story for the reader. Harder stories still open, after a note. */
export const fits = (e: Ev, age: Reading = state.age) => (e.m ?? 7) <= age
export const toast = (text: string) => set({ toast: { text, k: Date.now() } })
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
