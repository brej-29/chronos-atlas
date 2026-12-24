// Simplifies historical-basemaps GeoJSON (GPL-3.0, A. Ourednik) into small TopoJSON snapshots, and corrects its labels.
import mapshaper from 'mapshaper'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import { feature } from 'topojson-client'
const require = createRequire(import.meta.url), src = '.cache/raw/borders', out = 'public/borders'
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true })
const yearOf = (f) => { const m = f.match(/world_(bc)?(\d+)/); return m[1] ? -m[2] : +m[2] }

// typos, dated labels and map codes, for every year
const NAMES = {
  'Aboriginal tribes': 'Aboriginal Australians', 'Australian aboriginal hunter-gatherers': 'Aboriginal Australians', 'Tasmanian hunter-gatherers': 'Aboriginal Tasmanians', Semites: 'Semitic-speaking peoples', 'Archaic Amerindian hunter-gatherers': 'Early peoples of the Americas',
  'Hunters-gatherers': 'Hunter-gatherers', 'Plateau fichers and hunter gatherers': 'Plateau fishers and hunter-gatherers', 'Plain bison hunters': 'Plains bison hunters', 'Mesoamerican hunter-gatherers and maïze farmers': 'Mesoamerican maize farmers', 'Turcik tribes': 'Turkic peoples',
  Cimerians: 'Cimmerians', Zhoa: 'Zhou', Chinchoros: 'Chinchorro culture', 'Dakapeng culture': 'Dapenkeng culture', 'Tibeto-Burmanese': 'Tibeto-Burman peoples', 'Volga-Kamm': 'Volga-Kama', Sinic: 'Early Chinese cultures', 'Proto-Altaic pastoralists': 'Steppe pastoralists', Beaker: 'Bell Beaker culture', 'state societies and Aramaean kingdoms': 'Aramaean kingdoms',
  'German E. Africa (Tanganyika)': 'German East Africa', 'Cyraneica (UK Lybia)': 'Cyrenaica (UK)', 'Tripolitana (UK Lybia)': 'Tripolitania (UK)', 'Fezzan (Frech Lybia)': 'Fezzan (France)', 'Taiwanese Tribes': 'Indigenous Taiwanese', 'Finno-Ugric taiga hunter-gatherers': 'Finno-Ugric taiga peoples', 'Walbis Bay': 'Walvis Bay',
  Byelarus: 'Belarus', 'White Russia': 'Byelorussia', 'Gambia, The': 'Gambia', "Korea, Democratic People's Republic of": 'North Korea', 'Korea, Republic of': 'South Korea', 'Tanzania, United Republic of': 'Tanzania', Trinidad: 'Trinidad and Tobago', 'Dutch Guinea': 'Dutch New Guinea', 'Chinese warlords': 'Chinese Warlords', USA: 'United States',
}
const POWERS = { UK: 'United Kingdom', GB: 'United Kingdom', FR: 'France', France: 'France', IT: 'Italy', Italy: 'Italy', RU: 'Russia', Spain: 'Spain', Portugal: 'Portugal', Netherlands: 'Netherlands', Dutch: 'Netherlands', Belgium: 'Belgium', Danemark: 'Denmark', Austria: 'Austria', USA: 'United States', USSR: 'USSR', Soviet: 'USSR', Egypt: 'Egypt' }
const UK = 'United Kingdom', FR = 'France'
// the source uses today's names for colonies between 1920 and 1960
const COLONIAL = {
  Ghana: ['Gold Coast', UK], 'Gold Coast': ['Gold Coast', UK], Lesotho: ['Basutoland', UK], Botswana: ['Bechuanaland', UK], Malawi: ['Nyasaland', UK], Zambia: ['Northern Rhodesia', UK], Zimbabwe: ['Southern Rhodesia', UK], Rhodesia: ['Southern Rhodesia', UK], Tanzania: ['Tanganyika', UK],
  Kenya: ['Kenya', UK], Uganda: ['Uganda', UK], Nigeria: ['Nigeria', UK], 'Sierra Leone': ['Sierra Leone', UK], Gambia: ['Gambia', UK], Swaziland: ['Swaziland', UK], Sudan: ['Anglo-Egyptian Sudan', UK], Namibia: ['South West Africa', 'South Africa'], Burundi: ['Ruanda-Urundi', 'Belgium'], Rwanda: ['Ruanda-Urundi', 'Belgium'], Zaire: ['Belgian Congo', 'Belgium'],
  Congo: ['French Congo', FR], Benin: ['Dahomey', FR], 'Burkina Faso': ['Upper Volta', FR], Cameroon: ['French Cameroons', FR], 'Central African Republic': ['Ubangi-Shari', FR], Gabon: ['Gabon', FR], Djibouti: ['French Somaliland', FR], Togo: ['French Togoland', FR], Madagascar: ['Madagascar', FR], Morocco: ['Morocco', FR], Tunisia: ['Tunisia', FR], Algeria: ['Algeria', FR],
  Mozambique: ['Mozambique', 'Portugal'], Angola: ['Angola', 'Portugal'], 'Guinea-Bissau': ['Portuguese Guinea', 'Portugal'], Belize: ['British Honduras', UK], Guyana: ['British Guiana', UK], Suriname: ['Dutch Guiana', 'Netherlands'], Malaysia: ['British Malaya', UK], Brunei: ['Brunei', UK], 'Papua New Guinea': ['New Guinea', 'Australia'],
  Jamaica: ['Jamaica', UK], Fiji: ['Fiji', UK], 'Trinidad and Tobago': ['Trinidad and Tobago', UK], Bahamas: ['Bahamas', UK], Barbados: ['Barbados', UK], 'French Guiana': ['French Guiana', FR], 'Dutch East Indies': ['Dutch East Indies', 'Netherlands'], 'United Arab Emirates': ['Trucial States', UK], 'Trucial Oman': ['Trucial States', UK],
}
const BY_YEAR = {
  [-1500]: { 'Kingdom of David and Solomon': 'Canaan' },
  1920: { Philippines: ['Philippines', 'United States'], Iran: 'Persia', Eritrea: ['Eritrea', 'Italy'] }, 1930: { Philippines: ['Philippines', 'United States'], Iran: 'Persia', Eritrea: ['Eritrea', 'Italy'] },
  1938: { Israel: ['Mandatory Palestine', UK], Libya: ['Libya', 'Italy'] },
  1945: { Israel: ['Mandatory Palestine', UK], India: 'British Raj', Pakistan: 'British Raj', Bangladesh: 'British Raj', Burma: ['Burma', UK], 'Sri Lanka': ['Ceylon', UK], Indonesia: 'Dutch East Indies', Jordan: ['Transjordan', UK] },
  1949: { Bangladesh: 'East Pakistan', 'Sri Lanka': 'Ceylon', 'Germany/USSR': 'East Germany', Germany: 'West Germany', 'Korea/USSR': 'North Korea', Korea: 'South Korea', Newfoundland: 'Canada', 'Dominion of Newfoundland': 'Canada', Philippines: 'Philippines', Libya: 'Libya' },
  2010: { Burma: 'Myanmar', Zaire: 'DR Congo', Macedonia: 'North Macedonia', 'Ivory Coast': "Côte d'Ivoire" },
}
function tidy(p, year) {
  let n = (p.NAME || '').trim(), s = (p.SUBJECTO || '').trim().replace(/^\?$/, '')
  n = NAMES[n] ?? n; s = NAMES[s] ?? s
  const m = n.match(/^(.+) \((\w+)\)$/)
  if (m && POWERS[m[2]]) { n = m[1]; s = POWERS[m[2]] }
  n = n.replace(/ \(territory\)$/, '').replace(/\b[Tt]ribes$/, 'peoples').replace(/^\[/, '')
  if (year >= 1920) s = s.replace('United Kingdom of Great Britain and Ireland', UK)
  if (year >= 1922) n = n.replace('United Kingdom of Great Britain and Ireland', UK)
  const own = BY_YEAR[year] ?? {}, fix = own[`${n}/${s}`] ?? own[n] ?? (year >= 1920 && year < 1960 ? COLONIAL[n] : undefined)
  if (fix) [n, s] = Array.isArray(fix) ? fix : [fix, '']
  return { n, s: s === n ? '' : s, b: p.BORDERPRECISION || 1 }
}

// today's map, and the outlines of the West Bank and Gaza that the source lacks
const now = require('world-atlas/countries-50m.json'), names = Object.fromEntries(require('world-countries').map((c) => [c.ccn3, c.name.common]))
const today = feature(now, now.objects.countries).features
const [gaza, bank] = today.find((f) => f.id === '275').geometry.coordinates.map((c) => ({ type: 'Polygon', coordinates: c })).sort((a, b) => a.coordinates[0][0][0] - b.coordinates[0][0][0])
const extra = (year) => ({ 1949: [['West Bank', 'Jordan', bank], ['Gaza Strip', 'Egypt', gaza]], 1960: [['West Bank', 'Jordan', bank], ['Gaza Strip', 'Egypt', gaza]], 1967: [['West Bank', 'Israeli occupation', bank], ['Gaza Strip', 'Israeli occupation', gaza]] })[year]
  ?? (year > 1990 && year < 2020 ? [['Palestinian territories', '', bank], ['Palestinian territories', '', gaza]] : [])

const source = Object.fromEntries(fs.readdirSync(src).map((f) => [yearOf(f), () => JSON.parse(fs.readFileSync(`${src}/${f}`)).features]))
source[1949] = source[1945]; source[1967] = source[1960]
source[2020] = () => today.map((f) => ({ ...f, properties: { NAME: names[f.id] ?? f.properties.name.replace('N. Cyprus', 'Northern Cyprus'), BORDERPRECISION: 3 } }))
const years = Object.keys(source).map(Number).sort((a, b) => a - b)
for (const year of years) {
  const features = source[year]().filter((x) => x.geometry && !['', '?', 'Antarctica'].includes((x.properties.NAME || '').trim())).map((x) => ({ type: 'Feature', geometry: x.geometry, properties: tidy(x.properties, year) }))
  const add = extra(year), json = (f) => JSON.stringify({ type: 'FeatureCollection', features: f })
  const res = await mapshaper.applyCommands(
    `-i in.json name=base ${add.length ? '-i ps.json name=ps -erase target=base source=ps -merge-layers target=base,ps name=base' : ''} -dissolve2 target=base n,s,b -simplify visvalingam weighted 12% keep-shapes -clean -o out.json target=base format=topojson quantization=16000`,
    { 'in.json': json(features), 'ps.json': json(add.map(([n, s, geometry]) => ({ type: 'Feature', geometry, properties: { n, s, b: 3 } }))) })
  const topo = JSON.parse(res['out.json'])
  topo.objects = { p: Object.values(topo.objects)[0] }
  fs.writeFileSync(`${out}/${year}.json`, JSON.stringify(topo))
}
fs.writeFileSync('content/border-years.json', JSON.stringify(years))
console.log(years.length, 'snapshots', (fs.readdirSync(out).reduce((s, f) => s + fs.statSync(`${out}/${f}`).size, 0) / 1e6).toFixed(1) + 'MB')
