import { Link } from 'react-router-dom'
import Kartica from './Kartica'
import ZnackaZasedenosti from './ZnackaZasedenosti'
import { nazivKategorije, opisSlike } from '../data/parkirisca'
import { casVoznje, oblikujCeno, oblikujRazdaljo } from '../utils/razdalja'
import './ParkingKartica.css'

// Kartica enega parkirišča v mreži; razdalja je neobvezna (le, če poznamo lokacijo).
function ParkingKartica({ parkirisce, stevilka, razdalja }) {
  const p = parkirisce
  return (
    <Kartica as="article" className="parking-kartica">
      <img src={p.slika} alt={opisSlike(p)}
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = p.ponazoritev
            e.currentTarget.alt = `Ponazoritev: ${nazivKategorije(p.kategorija).toLowerCase()}`
          }} className="parking-kartica__slika" />
      <div className="parking-kartica__telo">
        <p className="parking-kartica__kategorija">
          {stevilka && <span className="parking-kartica__st">{stevilka}</span>}
          {nazivKategorije(p.kategorija)} · {p.kraj}
        </p>
        <h3>
          <Link to={`/parkirisca/${p.id}`} className="parking-kartica__povezava">
            {p.naziv}
          </Link>
        </h3>
        {razdalja != null && (
          <p className="parking-kartica__razdalja">
            {oblikujRazdaljo(razdalja)} · {casVoznje(razdalja)} min z avtom
          </p>
        )}
        <div className="parking-kartica__podatki">
          <ZnackaZasedenosti prosta={p.prostaMesta} vsa={p.steviloMest} />
          <strong>{oblikujCeno(p.cenaNaUro, p.placljivo)}</strong>
        </div>
        <ul className="parking-kartica__lastnosti" aria-label="Lastnosti">
          {p.polnilnica && <li>Polnilnica</li>}
          {p.pokrito && <li>Pokrito</li>}
        </ul>
      </div>
    </Kartica>
  )
}

export default ParkingKartica
