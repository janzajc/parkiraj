import { useMemo, useState } from 'react'
import IskanjeInFilter from '../components/IskanjeInFilter'
import ParkingKartica from '../components/ParkingKartica'
import Zemljevid from '../components/Zemljevid'
import Gumb from '../components/Gumb'
import { parkirisca } from '../data/parkirisca'
import { filtriraj, PRAZEN_FILTER } from '../utils/filter'
import './Parkirisca.css'

function Parkirisca() {
  const [filter, setFilter] = useState(PRAZEN_FILTER)
  const rezultati = useMemo(() => filtriraj(parkirisca, filter), [filter])

  return (
    <section className="vsebnik stran" aria-labelledby="naslov-seznama">
      <div className="seznam__glava">
        <div>
          <h1 id="naslov-seznama">Parkirišča</h1>
          <p className="uvod">Poišči parkirišče po imenu ali ga zoži s filtri. Zemljevid prikazuje samo zadetke.</p>
        </div>
        <Gumb to="/parkirisca/novo" varianta="obroba">
          Dodaj parkirišče
        </Gumb>
      </div>

      <IskanjeInFilter filter={filter} onSpremeni={setFilter} />

      <p className="seznam__stevec" aria-live="polite">
        Najdenih: {rezultati.length} od {parkirisca.length}
      </p>

      {rezultati.length > 0 && (
        <div className="seznam__zemljevid">
          <Zemljevid parkirisca={rezultati} visina={300} oznakaZemljevida="Zemljevid najdenih parkirišč" />
        </div>
      )}

      {rezultati.length ? (
        <div className="mreza">
          {rezultati.map((p, i) => (
            <ParkingKartica key={p.id} parkirisce={p} stevilka={i + 1} />
          ))}
        </div>
      ) : (
        <p className="seznam__prazno">Ni parkirišč, ki bi ustrezala izbranim filtrom.</p>
      )}
    </section>
  )
}

export default Parkirisca
