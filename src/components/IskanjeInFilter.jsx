import VnosnoPolje from './VnosnoPolje'
import Stikalo from './Stikalo'
import Gumb from './Gumb'
import { KATEGORIJE, KRAJI } from '../data/parkirisca'
import { PRAZEN_FILTER } from '../utils/filter'
import './IskanjeInFilter.css'

// Vmesnik za iskanje in filtriranje seznama parkirišč.
function IskanjeInFilter({ filter, onSpremeni }) {
  const nastavi = (polje) => (e) =>
    onSpremeni({ ...filter, [polje]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  return (
    <form className="filter" role="search" aria-label="Iskanje parkirišč" onSubmit={(e) => e.preventDefault()}>
      <div className="filter__iskanje">
        <VnosnoPolje oznaka="Iskanje" vrsta="search" placeholder="Ime, ulica ali kraj" value={filter.iskanje} onChange={nastavi('iskanje')} />
      </div>
      <VnosnoPolje
        oznaka="Kategorija"
        vrsta="select"
        value={filter.kategorija}
        onChange={nastavi('kategorija')}
        moznosti={[{ vrednost: '', naziv: 'Vse kategorije' }, ...KATEGORIJE.map((k) => ({ vrednost: k.id, naziv: k.naziv }))]}
      />
      <VnosnoPolje
        oznaka="Kraj"
        vrsta="select"
        value={filter.kraj}
        onChange={nastavi('kraj')}
        moznosti={[{ vrednost: '', naziv: 'Vsi kraji' }, ...KRAJI.map((k) => ({ vrednost: k, naziv: k }))]}
      />
      <VnosnoPolje
        oznaka="Razvrsti po"
        vrsta="select"
        value={filter.razvrsti}
        onChange={nastavi('razvrsti')}
        moznosti={[
          { vrednost: 'naziv', naziv: 'Nazivu' },
          { vrednost: 'cena', naziv: 'Ceni' },
          { vrednost: 'prosta', naziv: 'Številu prostih mest' },
        ]}
      />
      <div className="filter__stikala">
        <Stikalo oznaka="Samo s polnilnico" checked={filter.polnilnica} onChange={nastavi('polnilnica')} />
        <Stikalo oznaka="Samo s prostimi mesti" checked={filter.samoProsta} onChange={nastavi('samoProsta')} />
        <Gumb varianta="obroba" onClick={() => onSpremeni(PRAZEN_FILTER)}>
          Počisti filtre
        </Gumb>
      </div>
    </form>
  )
}

export default IskanjeInFilter
