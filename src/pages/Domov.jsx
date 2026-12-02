import { useMemo, useState } from 'react'
import Gumb from '../components/Gumb'
import Sporocilo from '../components/Sporocilo'
import Zemljevid from '../components/Zemljevid'
import ParkingKartica from '../components/ParkingKartica'
import { parkirisca } from '../data/parkirisca'
import { razdalja } from '../utils/razdalja'
import './Domov.css'

const NAPAKE = {
  1: 'Dostop do lokacije je zavrnjen. Dovoli ga v nastavitvah brskalnika in poskusi znova.',
  2: 'Lokacije ni bilo mogoče določiti. Preveri, ali je lokacija na napravi vklopljena.',
  3: 'Iskanje lokacije je trajalo predolgo. Poskusi znova.',
}

function Domov() {
  const [jaz, setJaz] = useState(null)
  const [stanje, setStanje] = useState('zacetek')
  const [napaka, setNapaka] = useState('')

  // Prosta parkirišča, razvrščena od najbližjega.
  const najblizja = useMemo(() => {
    if (!jaz) return []
    return parkirisca
      .filter((p) => p.prostaMesta > 0)
      .map((p) => ({ ...p, razdalja: razdalja(jaz, p) }))
      .sort((a, b) => a.razdalja - b.razdalja)
      .slice(0, 3)
  }, [jaz])

  function najdi() {
    if (!navigator.geolocation) {
      setStanje('napaka')
      setNapaka('Tvoj brskalnik ne podpira določanja lokacije.')
      return
    }
    setStanje('iscem')
    navigator.geolocation.getCurrentPosition(
      (poz) => {
        setJaz({ lat: poz.coords.latitude, lng: poz.coords.longitude })
        setStanje('najdeno')
      },
      (e) => {
        setStanje('napaka')
        setNapaka(NAPAKE[e.code] ?? NAPAKE[2])
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    )
  }

  return (
    <>
      <section className="domov-uvod">
        <div className="vsebnik domov-uvod__vrstica">
          <div>
            <h1>Najbližje prosto parkirišče v nekaj sekundah</h1>
            <p className="uvod">
              Parkiraj prebere tvojo lokacijo in pokaže prosta parkirišča, razvrščena po razdalji – brez izbiranja
              kraja ali izhodišča.
            </p>
            <Gumb onClick={najdi} disabled={stanje === 'iscem'}>
              {stanje === 'iscem' ? 'Iščem tvojo lokacijo …' : 'Najdi mi parking'}
            </Gumb>
          </div>
          <Zemljevid
            parkirisca={najblizja.length ? najblizja : parkirisca}
            jaz={jaz}
            izbranoId={najblizja[0]?.id}
            visina={320}
            oznakaZemljevida="Zemljevid parkirišč"
          />
        </div>
      </section>

      <section className="vsebnik stran" aria-labelledby="rezultati">
        <h2 id="rezultati">{najblizja.length ? 'Najbližja prosta parkirišča' : 'Kako deluje'}</h2>
        {stanje === 'napaka' && <Sporocilo vrsta="napaka">{napaka}</Sporocilo>}
        {najblizja.length > 0 ? (
          <div className="mreza">
            {najblizja.map((p, i) => (
              <ParkingKartica key={p.id} parkirisce={p} stevilka={i + 1} razdalja={p.razdalja} />
            ))}
          </div>
        ) : (
          <ol className="koraki">
            <li>
              <strong>Pritisni »Najdi mi parking«</strong> in dovoli dostop do lokacije.
            </li>
            <li>
              <strong>Poglej najbližja prosta mesta</strong> – razdalja, čas vožnje in cena.
            </li>
            <li>
              <strong>Izberi parkirišče</strong> in se s klikom na »Pelji me tja« odpelji do njega.
            </li>
          </ol>
        )}
      </section>
    </>
  )
}

export default Domov
