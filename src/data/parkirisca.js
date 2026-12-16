// Vsa javna parkirišča v Sloveniji iz OpenStreetMap (© sodelavci OpenStreetMap, licenca ODbL).
// Podatke osveži z: node scripts/pripravi-parkirisca.mjs
// OSM ne pozna trenutne zasedenosti, zato je prostaMesta null (ni podatka).
import garaza from '../assets/garaza.svg'
import parkirisce from '../assets/parkirisce.svg'
import obCesti from '../assets/ob-cesti.svg'
import parkAndRide from '../assets/park-and-ride.svg'
import osm from './osm-parkirisca.json'

export const KATEGORIJE = [
  { id: 'garaza', naziv: 'Garažna hiša', slika: garaza },
  { id: 'parkirisce', naziv: 'Parkirišče', slika: parkirisce },
  { id: 'ob-cesti', naziv: 'Parkiranje ob cesti', slika: obCesti },
  { id: 'park-and-ride', naziv: 'P+R', slika: parkAndRide },
]

const kategorijaPoId = Object.fromEntries(KATEGORIJE.map((k) => [k.id, k]))

function opis(p) {
  const deli = [`${p.kategorijaNaziv} v kraju ${p.kraj}.`]
  if (p.zaStranke) deli.push('Namenjeno strankam bližnjih trgovin ali ustanov.')
  if (p.placljivo === true) deli.push('Parkiranje je plačljivo.')
  if (p.placljivo === false) deli.push('Parkiranje je brezplačno.')
  deli.push('Vir: OpenStreetMap.')
  return deli.join(' ')
}

export const parkirisca = osm.zapisi.map(([id, lat, lng, kat, kraj, mesto, ulica, steviloMest, cena, polnilnica, pokrito, zaStranke, ime, delovniCas, fotografija]) => {
  const k = kategorijaPoId[kat]
  const imeKraja = osm.imena[kraj]
  const imeUlice = ulica === null ? null : osm.imena[ulica]
  const p = {
    id,
    naziv: ime || `${k.naziv} ${imeUlice ?? imeKraja}`,
    kategorija: kat,
    kategorijaNaziv: k.naziv,
    kraj: imeKraja,
    mesto: osm.imena[mesto],
    naslov: imeUlice ? `${imeUlice}, ${imeKraja}` : imeKraja,
    lat,
    lng,
    cenaNaUro: cena === 0 ? 0 : null,
    placljivo: cena === null ? null : cena === 1,
    steviloMest,
    prostaMesta: null,
    polnilnica: polnilnica === 1,
    pokrito: pokrito === 1,
    zaStranke: zaStranke === 1,
    delovniCas: delovniCas || 'Ni podatka',
    // Prava fotografija, če jo parkirišče ima v OSM, sicer ponazoritev kategorije.
    slika: fotografija ?? k.slika,
    fotografija: Boolean(fotografija),
    ponazoritev: k.slika,
  }
  p.opis = opis(p)
  return p
})

// Mesta za filter (najbližje mesto vsakega parkirišča), po abecedi.
export const MESTA = [...new Set(parkirisca.map((p) => p.mesto))].sort((a, b) => a.localeCompare(b, 'sl'))

const poId = new Map(parkirisca.map((p) => [p.id, p]))
export const najdiParkirisce = (id) => poId.get(String(id))

export const opisSlike = (p) =>
  p.fotografija ? `Fotografija: ${p.naziv}` : `Ponazoritev: ${nazivKategorije(p.kategorija).toLowerCase()}`

export const nazivKategorije = (id) => kategorijaPoId[id]?.naziv ?? id
