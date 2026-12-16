// Pripravi seznam vseh javnih parkirišč v Sloveniji iz OpenStreetMap (© sodelavci OSM, licenca ODbL).
// Uporaba: node scripts/pripravi-parkirisca.mjs            (prenese podatke s strežnika Overpass)
//          node scripts/pripravi-parkirisca.mjs a.json b.json c.json  (uporabi že prenesene odgovore)
import { readFile, writeFile } from 'node:fs/promises'

const OVERPASS = [
  'https://overpass-api.de/api/interpreter',
  'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
]
const OBMOCJE = 'area["ISO3166-1"="SI"][admin_level=2]->.a;'
const POIZVEDBA_PARKIRISCA = `[out:json][timeout:180];${OBMOCJE}nwr["amenity"="parking"](area.a);out center tags;`
const POIZVEDBA_KRAJI = `[out:json][timeout:180];${OBMOCJE}(node["place"~"^(city|town|village|suburb)$"](area.a);nwr["amenity"="charging_station"](area.a););out center tags;`
const POIZVEDBA_ULICE = `[out:json][timeout:300];${OBMOCJE}way["highway"~"^(primary|secondary|tertiary|unclassified|residential|living_street|pedestrian|service|trunk)$"]["name"](area.a);out center tags qt;`

async function prenesi(poizvedba) {
  for (let poskus = 0; poskus < 6; poskus++) {
    for (const url of OVERPASS) {
      try {
        const odgovor = await fetch(url, { method: 'POST', body: new URLSearchParams({ data: poizvedba }) })
        if (odgovor.ok) return (await odgovor.json()).elements
      } catch {
        // poskusi naslednji strežnik
      }
    }
    await new Promise((r) => setTimeout(r, 10000 * 2 ** poskus))
  }
  throw new Error('Strežniki Overpass niso dosegljivi.')
}

const beri = async (pot) => JSON.parse(await readFile(pot, 'utf8')).elements
const [parkirisca, kraji, ulice] = process.argv[4]
  ? await Promise.all([beri(process.argv[2]), beri(process.argv[3]), beri(process.argv[4])])
  : [await prenesi(POIZVEDBA_PARKIRISCA), await prenesi(POIZVEDBA_KRAJI), await prenesi(POIZVEDBA_ULICE)]

const tocka = (e) => (e.center ? [e.center.lat, e.center.lon] : [e.lat, e.lon])
const zaokrozi = (x) => Math.round(x * 1e5) / 1e5
// Hitra približna razdalja (v stopinjah) – dovolj za iskanje najbližjega kraja.
const kvadratRazdalje = ([a, b], [c, d]) => (a - c) ** 2 + ((b - d) * 0.69) ** 2

const naselja = kraji.filter((e) => e.tags.place && e.tags.name).map((e) => ({ ime: e.tags.name, t: tocka(e), mesto: ['city', 'town'].includes(e.tags.place) }))
const mesta = naselja.filter((n) => n.mesto)
const polnilnice = kraji.filter((e) => e.tags.amenity === 'charging_station').map(tocka)

// Središča ulic v mreži celic po 0,01°, da hitro najdemo najbližjo ulico.
const CELICA = 0.01
const celica = ([lat, lng]) => `${Math.floor(lat / CELICA)},${Math.floor(lng / CELICA)}`
const mrezaUlic = new Map()
for (const u of ulice) {
  const t = tocka(u)
  const kljuc = celica(t)
  if (!mrezaUlic.has(kljuc)) mrezaUlic.set(kljuc, [])
  mrezaUlic.get(kljuc).push({ ime: u.tags.name, t })
}

// Najbližja ulica (do ~400 m) ali null.
function najblizjaUlica(t) {
  const [y, x] = celica(t).split(',').map(Number)
  let naj = null
  let d = 0.0036 ** 2
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      for (const u of mrezaUlic.get(`${y + dy},${x + dx}`) ?? []) {
        const r = kvadratRazdalje(u.t, t)
        if (r < d) [naj, d] = [u.ime, r]
      }
    }
  }
  return naj
}

// Povezava do fotografije parkirišča, če jo ima zapis v OSM (neposredna slika ali datoteka na Wikimedia Commons).
function urlFotografije(tags) {
  if (/^https:\/\/\S+\.(jpe?g|png|webp)(\?\S*)?$/i.test(tags.image ?? '')) return tags.image
  const datoteka = (tags.wikimedia_commons ?? '').match(/^File:(.+)$/)
  if (datoteka) return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(datoteka[1])}?width=800`
  return null
}

function najblizje(seznam, t) {
  let naj = seznam[0]
  let d = Infinity
  for (const n of seznam) {
    const x = kvadratRazdalje(n.t, t)
    if (x < d) [naj, d] = [n, x]
  }
  return naj.ime
}

function kategorija(tags) {
  if (['multi-storey', 'underground'].includes(tags.parking)) return 'garaza'
  if (tags.park_ride && tags.park_ride !== 'no') return 'park-and-ride'
  if (/P\s*\+\s*R/i.test(tags.name ?? '')) return 'park-and-ride'
  if (['street_side', 'lane', 'layby', 'on_kerb', 'half_on_kerb'].includes(tags.parking)) return 'ob-cesti'
  return 'parkirisce'
}

const imena = []
const indeksImena = new Map()
const ime = (niz) => {
  if (!indeksImena.has(niz)) {
    indeksImena.set(niz, imena.length)
    imena.push(niz)
  }
  return indeksImena.get(niz)
}

// Zasebna parkirišča in parkirišča z dovolilnico izpustimo.
const javna = parkirisca.filter((e) => !['private', 'no', 'permit'].includes(e.tags?.access))
const zapisi = javna.map((e) => {
  const tags = e.tags ?? {}
  const t = tocka(e)
  const polnilnica = Number(tags['capacity:charging']) > 0 || polnilnice.some((p) => kvadratRazdalje(p, t) < 0.0006 ** 2)
  const pokrito = tags.covered === 'yes' || ['multi-storey', 'underground'].includes(tags.parking)
  const cena = tags.fee === 'no' ? 0 : tags.fee === 'yes' ? 1 : null
  const stMest = Number.parseInt(tags.capacity, 10)
  const ulica = najblizjaUlica(t)
  const fotografija = urlFotografije(tags)
  // [id, lat, lng, kategorija, kraj, mesto, ulica, št. mest, plačljivo, polnilnica, pokrito, za stranke, ime, delovni čas, fotografija]
  return [
    `${e.type[0]}${e.id}`,
    zaokrozi(t[0]),
    zaokrozi(t[1]),
    kategorija(tags),
    ime(najblizje(naselja, t)),
    ime(najblizje(mesta, t)),
    ulica ? ime(ulica) : null,
    Number.isFinite(stMest) && stMest > 0 ? stMest : null,
    cena,
    polnilnica ? 1 : 0,
    pokrito ? 1 : 0,
    tags.access === 'customers' ? 1 : 0,
    tags.name ?? '',
    tags.opening_hours ?? '',
    fotografija,
  ]
})

await writeFile(new URL('../src/data/osm-parkirisca.json', import.meta.url), JSON.stringify({ imena, zapisi }))
console.log(`Zapisanih ${zapisi.length} parkirišč (od ${parkirisca.length}), ${imena.length} imen.`)
