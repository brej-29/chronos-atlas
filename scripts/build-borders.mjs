// Simplifies historical-basemaps GeoJSON (GPL-3.0, A. Ourednik) into small TopoJSON snapshots, and corrects its labels.
import mapshaper from 'mapshaper'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import { feature } from 'topojson-client'
const require = createRequire(import.meta.url), src = '.cache/raw/borders', out = 'public/borders'
const only = process.argv.slice(2).map(Number) // "node scripts/build-borders.mjs 1815 1960" rebuilds just those maps
if (!only.length) fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
const yearOf = (f) => { const m = f.match(/world_(bc)?(\d+)/); return m[1] ? -m[2] : +m[2] }

// typos, dated labels and map codes, for every year
const NAMES = {
  'Aboriginal tribes': 'Aboriginal Australians', 'Australian aboriginal hunter-gatherers': 'Aboriginal Australians', 'Tasmanian hunter-gatherers': 'Aboriginal Tasmanians', Semites: 'Semitic-speaking peoples', 'Archaic Amerindian hunter-gatherers': 'Early peoples of the Americas',
  'Hunters-gatherers': 'Hunter-gatherers', 'Plateau fichers and hunter gatherers': 'Plateau fishers and hunter-gatherers', 'Plain bison hunters': 'Plains bison hunters', 'Mesoamerican hunter-gatherers and maïze farmers': 'Mesoamerican maize farmers', 'Turcik tribes': 'Turkic peoples',
  Cimerians: 'Cimmerians', Zhoa: 'Zhou', Chinchoros: 'Chinchorro culture', 'Dakapeng culture': 'Dapenkeng culture', 'Tibeto-Burmanese': 'Tibeto-Burman peoples', 'Volga-Kamm': 'Volga-Kama', Sinic: 'Early Chinese cultures', 'Proto-Altaic pastoralists': 'Steppe pastoralists', Beaker: 'Bell Beaker culture', 'state societies and Aramaean kingdoms': 'Aramaean kingdoms',
  'German E. Africa (Tanganyika)': 'German East Africa', 'Cyraneica (UK Lybia)': 'Cyrenaica (UK)', 'Tripolitana (UK Lybia)': 'Tripolitania (UK)', 'Fezzan (Frech Lybia)': 'Fezzan (France)', 'Taiwanese Tribes': 'Indigenous Taiwanese', 'Finno-Ugric taiga hunter-gatherers': 'Finno-Ugric taiga peoples', 'Walbis Bay': 'Walvis Bay',
  Byelarus: 'Belarus', 'White Russia': 'Byelorussia', 'Gambia, The': 'Gambia', "Korea, Democratic People's Republic of": 'North Korea', 'Korea, Republic of': 'South Korea', 'Tanzania, United Republic of': 'Tanzania', Trinidad: 'Trinidad and Tobago', 'Dutch Guinea': 'Dutch New Guinea', 'Chinese warlords': 'Chinese Warlords', USA: 'United States',
  Etrurians: 'Etruscans', Koguryo: 'Goguryeo', Paekche: 'Baekje', Parhae: 'Balhae', Silia: 'Silla', Satavahanihara: 'Satavahanas', Dumonii: 'Dumnonii', Turingians: 'Thuringians', Irlanda: 'Irish kingdoms', Boihaenum: 'Boii', 'Toba Wei': 'Northern Wei', Luva: 'Lavo',
  'Rome (Constantinus)': 'Roman Empire', 'Rome (Maximian)': 'Roman Empire', 'Rome (Galerius)': 'Roman Empire', 'Rome (Diocletianus)': 'Roman Empire', 'Seljuk Caliphate': 'Sultanate of Rum', 'Buwayhid Emirates': 'Buyid dynasty', 'Mamluke Sultanate': 'Mamluk Sultanate', 'Kievan Rus': 'Kyivan Rus', 'Great Khanate': 'Yuan Empire', 'Khanate of the Golden Horde': 'Golden Horde',
  'Mixtec Empire': 'Mixtec city-states', Mexihcah: 'Aztec Empire', 'Triple Alliance': 'Aztec Empire', Wari: 'Inca Empire', Maori: 'Māori', Maoris: 'Māori', 'Quazaq Khanate': 'Kazakh Khanate', 'Mahratta states': 'Maratha states', 'Manchu Empire': 'Qing Empire', 'Tukular Caliphate': 'Toucouleur Empire', 'Austria Hungary': 'Austria-Hungary', 'Austro-Hungarian Empire': 'Austria-Hungary',
  Neterlands: 'Netherlands', 'United Kingdom of Netherlands': 'United Kingdom of the Netherlands', 'United Kingdom of Great Britain and Ireland': 'United Kingdom', 'Papuans (Papu)': 'Papuans', Touareg: 'Tuaregs', 'Republic of Turkey': 'Turkey',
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
// still colonies on the maps of 1960 and 1967
const LATE = { 1960: 'Lesotho Botswana Malawi Zambia Zimbabwe Tanzania Kenya Uganda Gambia Swaziland Namibia Burundi Rwanda Djibouti Algeria Mozambique Angola Guinea-Bissau Belize Guyana Suriname Brunei Jamaica Fiji Barbados Bahamas'.split(' '), 1967: 'Swaziland Namibia Djibouti Mozambique Angola Guinea-Bissau Belize Suriname Brunei Fiji Bahamas'.split(' ') }
for (const y of [1960, 1967]) LATE[y].push('Papua New Guinea', 'United Arab Emirates', 'French Guiana'); LATE[1960].push('Sierra Leone', 'Trinidad and Tobago'); LATE[1967].push('Zimbabwe')
// labels that are wrong for the year. An empty label takes the shape off the map: no name is better than a wrong one
const JOMON = { Ainu: 'Jōmon', 'Hurrian Kingdoms': '', Bantu: '', Dravidians: '', Austronesians: 'Hunter-gatherers' }
const BY_YEAR = {
  [-123000]: { 'Homo heidelbergensis': 'Homo sapiens' },
  [-10000]: { 'Okhotsk culture': '', Austronesians: 'Hunter-gatherers' }, [-8000]: { 'Okhotsk culture': '', Bantu: '', Austronesians: 'Hunter-gatherers' },
  [-5000]: { ...JOMON, Kelteminar: '', 'Norte Chico': '', 'Dapenkeng culture': '', Elam: '', Valdivia: '' },
  [-4000]: { ...JOMON, Egypt: 'Naqada culture', 'Indus valley civilization': 'Early farmers of the Indus', Ur: 'Uruk culture', 'Norte Chico': '', Minoan: '', Cycladic: '', Kerma: '', Elam: 'Susa' },
  [-3000]: { ...JOMON, Kerma: '', 'Indus valley civilization': 'Early towns of the Indus' },
  [-2000]: { Ainu: 'Jōmon', Thai: 'Early Chinese cultures', Koreans: 'Paleo-Koreans' },
  [-1500]: { 'Kingdom of David and Solomon': 'Canaan', Ainu: 'Jōmon', Zhou: 'Shang', 'Greek city-states': 'Mycenaeans', Saba: '', 'Aramaean kingdoms': '', Arameans: '', 'Urnfield cultures': 'Bronze Age farmers', Cimmerians: '', Urartu: '', Phrygians: '', Celtiberians: 'Bronze Age farmers' },
  [-1000]: { Ainu: 'Jōmon', 'Greek city-states': 'Greek-speaking peoples', Hittites: 'Neo-Hittite states', 'Aramaean kingdoms': '' },
  [-700]: { Ainu: 'Jōmon', 'La Tène culture': 'Hallstatt culture', 'Kingdom of David and Solomon': 'Judah', Hittites: '', 'Aramaean kingdoms': '' },
  [-400]: { 'Hallstatt culture': 'La Tène culture' },
  [-323]: { Teotihuacan: '' }, [-300]: { Teotihuacan: '', Italy: '' },
  [-200]: { Teotihuacan: '', Thai: '', Norsemen: 'Germanic peoples', Malays: 'Austronesians', 'Turkic peoples': '' },
  [-100]: { 'Mauryan Empire': 'Shunga Empire', 'Kushan Empire': 'Indo-Greek and Saka kingdoms' },
  200: { Magadha: 'Hindu kingdoms' }, 300: { 'Parthian Empire': 'Sasanian Empire', 'Suren Kingdom': '', Satavahanas: '' }, 400: { Meroe: '', Satavahanas: '', 'Suren Kingdom': '', Persia: 'Sasanian Empire' },
  500: { 'Western Roman Empire': '', 'Jin Empire': 'Southern dynasties', 'Kushan Principalities': 'Hephthalites', 'Poverty point culture': '', 'Marksville Culture': '' },
  600: { Chauhans: 'Hindu kingdoms', Ostrogoths: '' }, 700: { Teotihuacan: '', 'Sui Empire': 'Tang Empire', Goguryeo: 'Balhae' },
  800: { 'Toltec Empire': '' }, 900: { 'Tibetan Empire': 'Tibet', Yamato: 'Japan' }, 1000: { 'Denmark-Norway': 'Denmark and Norway' }, 1200: { 'Buyid dynasty': 'Khwarazmian and Abbasid lands' },
  1492: { Philippines: 'Philippine chiefdoms', 'Papua New Guinea': 'Papuans', Taiwan: 'Indigenous Taiwanese', 'Denmark-Norway': 'Kalmar Union' },
  1650: { 'Middag Kingdom/Qing Empire': 'Middag Kingdom', Malaya: 'Malay sultanates' },
  1715: { 'United Kingdom': 'Great Britain', Egypt: ['Egypt', 'Ottoman Empire'], 'Papua New Guinea': 'Papuans', Ethiopia: '', 'Trinidad and Tobago': ['Trinidad', 'Spain'], 'British American colonies': ['British American colonies', 'Great Britain'] },
  1783: { Quebec: ['Quebec', 'Great Britain'], 'United Kingdom': 'Great Britain', 'British Guiana': ['Guiana', 'Netherlands'] },
  1800: { Bundelkhand: 'Maratha Confederacy' }, 1815: { Canada: ['British North America', 'United Kingdom'], Malaya: 'Malay sultanates' },
  1880: { 'Papua New Guinea': 'Papuans' }, 1900: { 'Papua New Guinea': 'New Guinea', Egypt: ['Egypt', 'British occupation'], Belize: ['British Honduras', UK], India: ['British Raj', UK] },
  1914: { Malawi: ['Nyasaland', UK], Botswana: ['Bechuanaland', UK], Lesotho: ['Basutoland', UK], Djibouti: ['French Somaliland', FR], Belize: ['British Honduras', UK], Suriname: ['Dutch Guiana', 'Netherlands'], Guyana: ['British Guiana', UK], 'Papua New Guinea': 'New Guinea', Georgia: '', Armenia: '', Azerbaijan: '', 'British Protectorate': ['Aden Protectorate', UK] },
  1920: { Philippines: ['Philippines', 'United States'], Iran: 'Persia', Eritrea: ['Eritrea', 'Italy'] }, 1930: { Philippines: ['Philippines', 'United States'], Iran: 'Persia', Eritrea: ['Eritrea', 'Italy'], Byelorussia: 'USSR' },
  1938: { Israel: ['Mandatory Palestine', UK], Libya: ['Libya', 'Italy'] },
  1945: { Israel: ['Mandatory Palestine', UK], India: 'British Raj', Pakistan: 'British Raj', Bangladesh: 'British Raj', Burma: ['Burma', UK], 'Sri Lanka': ['Ceylon', UK], Indonesia: 'Dutch East Indies', Jordan: ['Transjordan', UK] },
  1949: { Bangladesh: 'East Pakistan', 'Sri Lanka': 'Ceylon', 'Germany/USSR': 'East Germany', Germany: 'West Germany', 'Korea/USSR': 'North Korea', Korea: 'South Korea', Newfoundland: 'Canada', 'Dominion of Newfoundland': 'Canada', Philippines: 'Philippines', Libya: 'Libya' },
  1960: { Malaysia: 'Malaya', Eritrea: 'Ethiopia' }, 1967: { Eritrea: 'Ethiopia' },
  2010: { Burma: 'Myanmar', Zaire: 'DR Congo', Macedonia: 'North Macedonia', 'Ivory Coast': "Côte d'Ivoire" },
}
function tidy(p, year) {
  let s = (p.SUBJECTO || '').trim().replace(/^\?$/, ''), n = (p.NAME || '').trim() || s
  n = NAMES[n] ?? n; s = NAMES[s] ?? s
  const m = n.match(/^(.+) \((\w+)\)$/)
  if (m && POWERS[m[2]]) { n = m[1]; s = POWERS[m[2]] }
  n = n.replace(/ \(territory\)$/, '').replace(/\b[Tt]ribes$/, 'peoples').replace(/^\[/, '')
  if (year < 1801 && s === UK) s = 'Great Britain'
  if (n === 'Ainu' && year > -700 && year < 1200) n = s = 'Epi-Jōmon peoples'
  const own = BY_YEAR[year] ?? {}, fix = own[`${n}/${s}`] ?? own[n] ?? ((year >= 1920 && year < 1960) || LATE[year]?.includes(n) ? COLONIAL[n] : undefined)
  if (fix !== undefined) [n, s] = Array.isArray(fix) ? fix : [fix, '']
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
for (const year of years.filter((y) => !only.length || only.includes(y))) {
  const features = source[year]().filter((x) => x.geometry && !['?', 'Antarctica'].includes((x.properties.NAME || '').trim())).map((x) => ({ type: 'Feature', geometry: x.geometry, properties: tidy(x.properties, year) })).filter((x) => /\D/.test(x.properties.n))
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
