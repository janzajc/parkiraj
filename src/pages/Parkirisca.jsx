import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IskanjeInFilter from '../components/IskanjeInFilter'
import ParkingKartica from '../components/ParkingKartica'
import Zemljevid from '../components/Zemljevid'
import Gumb from '../components/Gumb'
import { parkirisca } from '../data/parkirisca'
import { filtriraj, PRAZEN_FILTER } from '../utils/filter'
import './Parkirisca.css'

const NA_STRAN = 24

function Parkirisca() {
  const [filter, setFilter] = useState(PRAZEN_FILTER)
  const [prikazanih, setPrikazanih] = useState(NA_STRAN)
  const rezultati = useMemo(() => filtriraj(parkirisca, filter), [filter])
  const prikazani = useMemo(() => rezultati.slice(0, prikazanih), [rezultati, prikazanih])
  const navigate = useNavigate()
  const odpri = useCallback((id) => navigate(`/parkirisca/${id}`), [navigate])

  function spremeniFilter(nov) {
    setFilter(nov)
    setPrikazanih(NA_STRAN)
  }

  return (
    <section className="vsebnik stran" aria-labelledby="naslov-seznama">
      <div className="seznam__glava">
        <div>
          <h1 id="naslov-seznama">Parkirišča</h1>
          <p className="uvod">Vsa javna parkirišča v Sloveniji. Poišči parkirišče po imenu ali kraju ali ga zoži s filtri – zemljevid prikazuje samo zadetke.</p>
        </div>
        <Gumb to="/parkirisca/novo" varianta="obroba">
          Dodaj parkirišče
        </Gumb>
      </div>

      <IskanjeInFilter filter={filter} onSpremeni={spremeniFilter} />

      <p className="seznam__stevec" aria-live="polite">
        Najdenih: {rezultati.length.toLocaleString('sl')} od {parkirisca.length.toLocaleString('sl')}
      </p>

      {rezultati.length > 0 && (
        <div className="seznam__zemljevid">
          <Zemljevid parkirisca={prikazani} vsa={rezultati} onIzberi={odpri} visina={360} oznakaZemljevida="Zemljevid najdenih parkirišč" />
        </div>
      )}

      {rezultati.length ? (
        <>
          <div className="mreza">
            {prikazani.map((p, i) => (
              <ParkingKartica key={p.id} parkirisce={p} stevilka={i + 1} />
            ))}
          </div>
          {prikazani.length < rezultati.length && (
            <div className="seznam__vec">
              <Gumb varianta="obroba" onClick={() => setPrikazanih(prikazanih + NA_STRAN)}>
                Pokaži več ({(rezultati.length - prikazani.length).toLocaleString('sl')} še)
              </Gumb>
            </div>
          )}
        </>
      ) : (
        <p className="seznam__prazno">Ni parkirišč, ki bi ustrezala izbranim filtrom.</p>
      )}
    </section>
  )
}

export default Parkirisca
