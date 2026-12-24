// Coordinates of every capital, from Natural Earth populated places.
import fs from 'node:fs'
import { COUNTRIES } from './lib.mjs'
const fold = (s) => (s || '').normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase()
const cities = JSON.parse(fs.readFileSync('.cache/raw/places.json')).features.map((f) => f.properties), out = {}, missing = []
// places the source spells differently, or lists under another country
const FIX = { XK: [42.66, 21.17], PS: [31.9, 35.2], VA: [41.9, 12.45], NR: [-0.55, 166.92], BI: [-3.43, 29.93], IL: [31.77, 35.15] }
for (const c of COUNTRIES) {
  const mine = cities.filter((p) => p.iso_a2 === c.cca2 || p.adm0_a3 === c.cca3), cap = fold(c.capital[0])
  const p = mine.find((p) => [p.name, p.namealt, p.nameascii].some((n) => fold(n) === cap)) ?? mine.find((p) => /^Admin-0 capital$/.test(p.featurecla))
  if (FIX[c.cca2]) out[c.cca2] = FIX[c.cca2]
  else if (p) { out[c.cca2] = [+p.latitude.toFixed(2), +p.longitude.toFixed(2)]; if (fold(p.name) !== cap) missing.push(`${c.capital[0]}>${p.name}`) } else missing.push(c.name.common)
}
fs.writeFileSync('content/capitals.json', JSON.stringify(out))
console.log(Object.keys(out).length, 'capitals. Check:', missing.join(', '))
