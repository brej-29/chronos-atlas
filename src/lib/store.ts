import { useSyncExternalStore } from 'react'
import { DOMAINS, type Domain } from './data.ts'

type Saved = { visited: string[]; saved: string[]; done: string[]; best: Record<string, number>; simple: boolean; sound: boolean; intro: boolean }
export type State = Saved & { year: number; playing: boolean; domains: Domain[]; borders: boolean; routes: boolean; path: string[]; toast: { text: string; k: number } | null }

const KEY = 'chronos-atlas-2'
const fresh: Saved = { visited: [], saved: [], done: [], best: {}, simple: false, sound: false, intro: true }
function restore(): Saved { try { return { ...fresh, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return fresh } }
const parsePath = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent)

let state: State = { ...restore(), year: -2560, playing: false, domains: Object.keys(DOMAINS) as Domain[], borders: true, routes: true, path: parsePath(), toast: null }
const subs = new Set<() => void>()
export const get = () => state
export function set(p: Partial<State>) {
  state = { ...state, ...p }
  if (Object.keys(p).some((k) => k in fresh)) {
    const { visited, saved, done, best, simple, sound, intro } = state
    try { localStorage.setItem(KEY, JSON.stringify({ visited, saved, done, best, simple, sound, intro })) } catch { /* private mode: progress lasts for this visit */ }
  }
  subs.forEach((f) => f())
}
export const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f) } }
export const useStore = <T,>(sel: (s: State) => T): T => useSyncExternalStore(subscribe, () => sel(state))

addEventListener('hashchange', () => set({ path: parsePath() }))
export const go = (path: string) => { location.hash = '/' + path }

export const toggle = (key: 'visited' | 'saved' | 'done', id: string, on?: boolean) => {
  const has = state[key].includes(id)
  if (on === has) return
  set({ [key]: has ? state[key].filter((x) => x !== id) : [...state[key], id] })
}
export const toast = (text: string) => set({ toast: { text, k: Date.now() } })
export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
