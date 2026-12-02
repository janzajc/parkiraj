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

  function nastaviLokacijo(lokacija) {
    setJaz(lokacija)
    setStanje('najdeno')
    setNapaka('')
  }

  // Najprej hitra (manj natančna) lokacija prek omrežja, nato še poskus z GPS.
  function najdi() {
    if (!navigator.geolocation) {
      setStanje('napaka')
      setNapaka('Tvoj brskalnik ne podpira določanja lokacije.')
      return
    }
    setStanje('iscem')
    const uspeh = (poz) => nastaviLokacijo({ lat: poz.coords.latitude, lng: poz.coords.longitude })
    navigator.geolocation.getCurrentPosition(uspeh, (e) => {
      if (e.code === 1) {
        setStanje('napaka')
        setNapaka(NAPAKE[1])
        return
      }
      navigator.geolocation.getCurrentPosition(
        uspeh,
        (e2) => {
          setStanje('napaka')
          setNapaka(NAPAKE[e2.code] ?? NAPAKE[2])
        },
        { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 },
      )
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 })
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
            onKlik={stanje === 'napaka' || stanje === 'najdeno' ? nastaviLokacijo : undefined}
            visina={320}
            oznakaZemljevida="Zemljevid parkirišč"
          />
        </div>
      </section>

      <section className="vsebnik stran" aria-labelledby="rezultati">
        <h2 id="rezultati">{najblizja.length ? 'Najbližja prosta parkirišča' : 'Kako deluje'}</h2>
        {stanje === 'napaka' && (
          <Sporocilo vrsta="napaka">
            {napaka} Lahko pa klikneš na zemljevid tam, kjer si, in pokažem najbližja parkirišča.
          </Sporocilo>
        )}
        {stanje === 'najdeno' && (
          <p className="domov__namig">Lokacija ni prava? Klikni na zemljevid, kjer si.</p>
        )}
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
