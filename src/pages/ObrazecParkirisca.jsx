import { useState } from 'react'
import { useParams } from 'react-router-dom'
import VnosnoPolje from '../components/VnosnoPolje'
import Stikalo from '../components/Stikalo'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import Sporocilo from '../components/Sporocilo'
import { KATEGORIJE, KRAJI, najdiParkirisce } from '../data/parkirisca'
import './Obrazec.css'

const PRAZNO = {
  naziv: '',
  opis: '',
  kategorija: '',
  kraj: '',
  naslov: '',
  lat: '',
  lng: '',
  cenaNaUro: '',
  steviloMest: '',
  delovniCas: '',
  polnilnica: false,
  pokrito: false,
}

function preveri(v) {
  const n = {}
  if (v.naziv.trim().length < 3) n.naziv = 'Vpiši naziv (vsaj 3 znake).'
  if (v.opis.trim().length < 10) n.opis = 'Opis naj ima vsaj 10 znakov.'
  if (!v.kategorija) n.kategorija = 'Izberi kategorijo.'
  if (!v.kraj) n.kraj = 'Izberi kraj.'
  if (!v.naslov.trim()) n.naslov = 'Vpiši naslov.'
  if (v.lat === '' || Number(v.lat) < -90 || Number(v.lat) > 90) n.lat = 'Geografska širina mora biti med −90 in 90.'
  if (v.lng === '' || Number(v.lng) < -180 || Number(v.lng) > 180) n.lng = 'Geografska dolžina mora biti med −180 in 180.'
  if (v.cenaNaUro === '' || Number(v.cenaNaUro) < 0) n.cenaNaUro = 'Vpiši ceno (0 za brezplačno).'
  if (!Number.isInteger(Number(v.steviloMest)) || Number(v.steviloMest) < 1) n.steviloMest = 'Število mest mora biti celo število, večje od 0.'
  return n
}

function ObrazecParkirisca() {
  const { id } = useParams()
  const obstojece = id ? najdiParkirisce(id) : null
  const urejanje = Boolean(id)

  const [vrednosti, setVrednosti] = useState(() => {
    if (!obstojece) return PRAZNO
    const zacetne = {}
    for (const k of Object.keys(PRAZNO)) zacetne[k] = typeof obstojece[k] === 'number' ? String(obstojece[k]) : obstojece[k]
    return zacetne
  })
  const [napake, setNapake] = useState({})
  const [sporocilo, setSporocilo] = useState(null)

  if (urejanje && !obstojece) {
    return (
      <section className="vsebnik stran">
        <h1>Parkirišče ne obstaja</h1>
        <Gumb to="/parkirisca">Nazaj na seznam</Gumb>
      </section>
    )
  }

  const nastavi = (polje) => (e) =>
    setVrednosti({ ...vrednosti, [polje]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  function oddaj(e) {
    e.preventDefault()
    const n = preveri(vrednosti)
    setNapake(n)
    if (Object.keys(n).length) {
      setSporocilo({ vrsta: 'napaka', besedilo: 'Obrazec vsebuje napake. Popravi označena polja.' })
      return
    }
    setSporocilo({
      vrsta: 'uspeh',
      besedilo: 'Podatki so pravilni. Shranjevanje bo na voljo po povezavi z bazo podatkov.',
    })
  }

  return (
    <section className="vsebnik stran obrazec-stran" aria-labelledby="naslov-obrazca">
      <h1 id="naslov-obrazca">{urejanje ? `Uredi: ${obstojece.naziv}` : 'Dodaj parkirišče'}</h1>
      <p className="uvod">Polja, označena z zvezdico (*), so obvezna.</p>

      <Kartica as="form" className="obrazec" noValidate onSubmit={oddaj}>
        <fieldset>
          <legend>Osnovni podatki</legend>
          <VnosnoPolje oznaka="Naziv *" value={vrednosti.naziv} onChange={nastavi('naziv')} napaka={napake.naziv} />
          <VnosnoPolje oznaka="Opis *" vrsta="textarea" value={vrednosti.opis} onChange={nastavi('opis')} napaka={napake.opis} />
          <div className="obrazec__dva">
            <VnosnoPolje
              oznaka="Kategorija *"
              vrsta="select"
              value={vrednosti.kategorija}
              onChange={nastavi('kategorija')}
              napaka={napake.kategorija}
              moznosti={[{ vrednost: '', naziv: 'Izberi …' }, ...KATEGORIJE.map((k) => ({ vrednost: k.id, naziv: k.naziv }))]}
            />
            <VnosnoPolje
              oznaka="Kraj *"
              vrsta="select"
              value={vrednosti.kraj}
              onChange={nastavi('kraj')}
              napaka={napake.kraj}
              moznosti={[{ vrednost: '', naziv: 'Izberi …' }, ...KRAJI.map((k) => ({ vrednost: k, naziv: k }))]}
            />
          </div>
        </fieldset>

        <fieldset>
          <legend>Lokacija</legend>
          <VnosnoPolje oznaka="Naslov *" value={vrednosti.naslov} onChange={nastavi('naslov')} napaka={napake.naslov} autoComplete="street-address" />
          <div className="obrazec__dva">
            <VnosnoPolje oznaka="Geografska širina *" vrsta="number" step="any" value={vrednosti.lat} onChange={nastavi('lat')} napaka={napake.lat} pomoc="Npr. 46.3593" />
            <VnosnoPolje oznaka="Geografska dolžina *" vrsta="number" step="any" value={vrednosti.lng} onChange={nastavi('lng')} napaka={napake.lng} pomoc="Npr. 15.1109" />
          </div>
        </fieldset>

        <fieldset>
          <legend>Cena in zmogljivost</legend>
          <div className="obrazec__dva">
            <VnosnoPolje oznaka="Cena na uro (€) *" vrsta="number" min="0" step="0.1" value={vrednosti.cenaNaUro} onChange={nastavi('cenaNaUro')} napaka={napake.cenaNaUro} />
            <VnosnoPolje oznaka="Število mest *" vrsta="number" min="1" step="1" value={vrednosti.steviloMest} onChange={nastavi('steviloMest')} napaka={napake.steviloMest} />
          </div>
          <VnosnoPolje oznaka="Delovni čas" value={vrednosti.delovniCas} onChange={nastavi('delovniCas')} pomoc="Npr. Pon–sob 7.00–19.00" />
          <VnosnoPolje oznaka="Fotografija" vrsta="file" accept="image/*" pomoc="Neobvezno. Slika se bo shranila po povezavi z bazo." />
          <Stikalo oznaka="Ima polnilnico za električna vozila" checked={vrednosti.polnilnica} onChange={nastavi('polnilnica')} />
          <Stikalo oznaka="Pokrito parkirišče" checked={vrednosti.pokrito} onChange={nastavi('pokrito')} />
        </fieldset>

        {sporocilo && <Sporocilo vrsta={sporocilo.vrsta}>{sporocilo.besedilo}</Sporocilo>}

        <div className="obrazec__gumbi">
          <Gumb type="submit">{urejanje ? 'Shrani spremembe' : 'Dodaj parkirišče'}</Gumb>
          <Gumb to={urejanje ? `/parkirisca/${id}` : '/parkirisca'} varianta="obroba">
            Prekliči
          </Gumb>
        </div>
      </Kartica>
    </section>
  )
}

export default ObrazecParkirisca
