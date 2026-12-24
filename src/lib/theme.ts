import type { Domain } from './data.ts'

export type Theme = {
  dark: boolean; bg: string; bg2: string; surface: string; raise: string; ink: string; muted: string; line: string; accent: string; onAccent: string
  sea: string; seaDeep: string; land: string; landHi: string; edge: string; terr: string[]
  marble: number; lights: number; lines: number; core: [string, string]
}
// Every palette is built from the pigments named in content/world.mjs.
export const THEMES: Record<string, Theme> = {
  deep: { dark: true, bg: '#17130F', bg2: '#33231A', surface: '#231C17', raise: '#33291F', ink: '#F7EDDD', muted: '#C4B4A0', line: '#4D3F32', accent: '#F4C430', onAccent: '#1D1505',
    sea: '#2B2A2C', seaDeep: '#141314', land: '#5B4436', landHi: '#A87B52', edge: '#F4A230', terr: ['#7A5A40'], marble: 0, lights: 0, lines: 0, core: ['#3A2E27', '#E0B02A'] },
  stone: { dark: true, bg: '#26150D', bg2: '#4A2716', surface: '#351E13', raise: '#482A1B', ink: '#FBEBD8', muted: '#DDBC9F', line: '#6B4229', accent: '#F09A45', onAccent: '#2A1206',
    sea: '#3A2920', seaDeep: '#1E1410', land: '#B5662E', landHi: '#E9B27B', edge: '#1F120B', terr: ['#C9803F', '#A85424', '#D99B5C', '#8F4A22'], marble: 0, lights: 0, lines: 0.15, core: ['#A9582A', '#2A1A12'] },
  farm: { dark: false, bg: '#DDE8DC', bg2: '#F6F8F1', surface: '#F8FAF4', raise: '#E9F0E6', ink: '#1C2B22', muted: '#4B6054', line: '#BDCFBF', accent: '#0F6B4A', onAccent: '#FFFFFF',
    sea: '#5FA98A', seaDeep: '#2E7D60', land: '#F3EFE2', landHi: '#CDB48C', edge: '#1F5A43', terr: ['#C9D8A8', '#E2C99A', '#B8CFA0', '#D9B98A', '#A9C4A0'], marble: 0, lights: 0, lines: 0.25, core: ['#3E9A76', '#E9EFE2'] },
  bronze: { dark: true, bg: '#0D3563', bg2: '#1B5C9E', surface: '#0F2F56', raise: '#184373', ink: '#F4F2E6', muted: '#B5CBE3', line: '#2F5F95', accent: '#FFB366', onAccent: '#2B1500',
    sea: '#1F6FBF', seaDeep: '#0E3F7A', land: '#E8CF9A', landHi: '#B98A4C', edge: '#0A2747', terr: ['#D98E4A', '#C9643C', '#E3B45C', '#9DB06A', '#C78B6B'], marble: 0, lights: 0, lines: 0.35, core: ['#2272C3', '#E8CF9A'] },
  classical: { dark: true, bg: '#33102B', bg2: '#6A2456', surface: '#3B1532', raise: '#512146', ink: '#FAEFE9', muted: '#DDBBD0', line: '#73406A', accent: '#FF8F7A', onAccent: '#330A08',
    sea: '#7B2F63', seaDeep: '#451637', land: '#F0E7DC', landHi: '#BCA896', edge: '#33102B', terr: ['#E4573D', '#D9A441', '#8C6FB5', '#C97B8E', '#7E9C8B', '#E08E5A', '#B45A7A'], marble: 0, lights: 0, lines: 0.3, core: ['#74285C', '#E4573D'] },
  medieval: { dark: true, bg: '#171F5E', bg2: '#2C3FA8', surface: '#1B2468', raise: '#28338A', ink: '#FBF4DF', muted: '#C2C7EC', line: '#4350AE', accent: '#F5C64D', onAccent: '#241A00',
    sea: '#2B45B8', seaDeep: '#16226E', land: '#F1E2B8', landHi: '#C39E55', edge: '#141A52', terr: ['#D8432F', '#3E8E62', '#E0A531', '#7F68C2', '#C76A3A', '#5C93B8', '#B5476E'], marble: 0, lights: 0, lines: 0.7, core: ['#2F47BF', '#F0C04A'] },
  exploration: { dark: false, bg: '#C5DDD2', bg2: '#EEF5EC', surface: '#F5F9F2', raise: '#E1EDE4', ink: '#2B1218', muted: '#5C4A4B', line: '#AFCABD', accent: '#A3133B', onAccent: '#FFFFFF',
    sea: '#83BBA8', seaDeep: '#4B9480', land: '#F6ECCF', landHi: '#CFB37B', edge: '#5B2230', terr: ['#D9788A', '#E3B25B', '#8FB573', '#C98BB0', '#E08F62', '#7FA9B8', '#B9A15C'], marble: 0, lights: 0, lines: 1, core: ['#5BA38D', '#A3133B'] },
  industrial: { dark: true, bg: '#0B2E4A', bg2: '#17557F', surface: '#0D2A43', raise: '#153C5C', ink: '#EFF6FA', muted: '#A9C7DA', line: '#2A5877', accent: '#FFC928', onAccent: '#1F1600',
    sea: '#0F4A73', seaDeep: '#08304E', land: '#CFE0E8', landHi: '#8FB0C2', edge: '#EAF4F9', terr: ['#F2C230', '#7FB4D0', '#E08C4A', '#A8C5A0', '#D7877E', '#9FA8D0', '#D9C48A'], marble: 0, lights: 0, lines: 0.55, core: ['#124F7A', '#F2B90F'] },
  world: { dark: false, bg: '#D5D6D3', bg2: '#F2F2EF', surface: '#FAFAF8', raise: '#E8E8E4', ink: '#191B1D', muted: '#55595C', line: '#C2C4C1', accent: '#B4121F', onAccent: '#FFFFFF',
    sea: '#B4C3C9', seaDeep: '#8FA4AD', land: '#F0EEE6', landHi: '#C2B9A6', edge: '#3A3F42', terr: ['#D8605A', '#E5B45E', '#8FB08C', '#87A5C0', '#C79AB5', '#D99768', '#A9A07C'], marble: 0.25, lights: 0, lines: 0, core: ['#9BA09F', '#BE1622'] },
  digital: { dark: true, bg: '#080D2B', bg2: '#17226B', surface: '#10163D', raise: '#1C2459', ink: '#F1F3FF', muted: '#B0B8E6', line: '#333E85', accent: '#8FA5FF', onAccent: '#070C2B',
    sea: '#16329A', seaDeep: '#0A1450', land: '#26357F', landHi: '#6E86E0', edge: '#8FA5FF', terr: ['#3D55C4', '#5A48B0', '#2F6FB5', '#7A4AA8', '#3A8AA0', '#4C5FD6', '#6B5BC9'], marble: 0.35, lights: 1, lines: 0, core: ['#2B4BE0', '#F1F3FF'] },
}
const DARK: Record<Domain, string> = { power: '#FF9C8A', science: '#7FD6FF', arts: '#E2B3FF', trade: '#FFD36B', people: '#8FEBB8', nature: '#CDE87A' }
const LIGHT: Record<Domain, string> = { power: '#9E2317', science: '#0B5680', arts: '#6D2A86', trade: '#7A4B00', people: '#0A5E46', nature: '#445E0C' }
export const domainColors = (t: Theme) => (t.dark ? DARK : LIGHT)

let current = ''
export function applyTheme(id: string) {
  if (id === current) return
  current = id
  const t = THEMES[id], s = document.documentElement.style
  for (const k of ['bg', 'bg2', 'surface', 'raise', 'ink', 'muted', 'line', 'accent', 'onAccent'] as const) s.setProperty(`--${k}`, t[k])
  for (const [k, v] of Object.entries(domainColors(t))) s.setProperty(`--${k}`, v)
  s.colorScheme = t.dark ? 'dark' : 'light'
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t.bg)
}
