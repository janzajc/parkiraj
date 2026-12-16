import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Gumb from '../components/Gumb'
import Kartica from '../components/Kartica'
import Sporocilo from '../components/Sporocilo'
import Zemljevid from '../components/Zemljevid'
import ZnackaZasedenosti from '../components/ZnackaZasedenosti'
import { najdiParkirisce, nazivKategorije, opisSlike, parkirisca } from '../data/parkirisca'
import { oblikujCeno } from '../utils/razdalja'
import './Podrobnosti.css'

function Podrobnosti() {
  const { id } = useParams()
  const p = najdiParkirisce(id)
  const [obvestilo, setObvestilo] = useState('')
  const navigate = useNavigate()
  const samoTo = useMemo(() => (p ? [p] : []), [p])

  if (!p) {
    return (
      <section className="vsebnik stran">
        <h1>Parkirišče ne obstaja</h1>
        <p className="uvod">Parkirišča z oznako »{id}« ni v seznamu.</p>
        <Gumb to="/parkirisca">Nazaj na seznam</Gumb>
      </section>
    )
  }

  const navigacija = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=driving`

  return (
    <article className="vsebnik stran podrobnosti">
      <nav aria-label="Drobtine" className="drobtine">
        <Link to="/parkirisca">Parkirišča</Link> / <span aria-current="page">{p.naziv}</span>
      </nav>

      <header className="podrobnosti__glava">
        <p className="podrobnosti__kategorija">
          {nazivKategorije(p.kategorija)} · {p.kraj}
          {p.mesto !== p.kraj && ` (${p.mesto})`}
        </p>
        <h1>{p.naziv}</h1>
        <p className="uvod">{p.opis}</p>
      </header>

      <div className="podrobnosti__mreza">
        <div className="podrobnosti__levo">
          <img src={p.slika} alt={opisSlike(p)}
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = p.ponazoritev
            e.currentTarget.alt = `Ponazoritev: ${nazivKategorije(p.kategorija).toLowerCase()}`
          }} className="podrobnosti__slika" />
          <Zemljevid
            parkirisca={samoTo}
            vsa={parkirisca}
            onIzberi={(drugo) => navigate(`/parkirisca/${drugo}`)}
            izbranoId={p.id} visina={280} oznakaZemljevida={`Lokacija: ${p.naziv}`} />
        </div>

        <Kartica className="podrobnosti__podatki">
          <h2>Podatki</h2>
          <dl>
            <dt>Število mest</dt>
            <dd>
              <ZnackaZasedenosti prosta={p.prostaMesta} vsa={p.steviloMest} />
            </dd>
            <dt>Cena</dt>
            <dd>{oblikujCeno(p.cenaNaUro, p.placljivo)}</dd>
            <dt>Lokacija</dt>
            <dd>{p.naslov}</dd>
            {p.zaStranke && (
              <>
                <dt>Dostop</dt>
                <dd>Samo za stranke</dd>
              </>
            )}
            <dt>Delovni čas</dt>
            <dd>{p.delovniCas}</dd>
            <dt>Polnilnica</dt>
            <dd>{p.polnilnica ? 'Da' : 'Ne'}</dd>
            <dt>Pokrito</dt>
            <dd>{p.pokrito ? 'Da' : 'Ne'}</dd>
          </dl>
          <div className="podrobnosti__gumbi">
            <Gumb href={navigacija} sirok>
              Pelji me tja
            </Gumb>
            <Gumb to={`/parkirisca/${p.id}/uredi`} varianta="obroba" sirok>
              Uredi
            </Gumb>
            <Gumb
              varianta="nevarno"
              sirok
              onClick={() => setObvestilo('Brisanje bo na voljo po povezavi z bazo podatkov.')}
            >
              Izbriši
            </Gumb>
          </div>
          <Sporocilo vrsta="info">{obvestilo}</Sporocilo>
        </Kartica>
      </div>
    </article>
  )
}

export default Podrobnosti
