import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
  const navigate = useNavigate()
  const odpri = useCallback((id) => navigate(`/parkirisca/${id}`), [navigate])

  // Parkirišča, ki niso polna, razvrščena od najbližjega.
  const najblizja = useMemo(() => {
    if (!jaz) return []
    return parkirisca
      .filter((p) => p.prostaMesta !== 0)
      .map((p) => ({ ...p, razdalja: razdalja(jaz, p) }))
      .sort((a, b) => a.razdalja - b.razdalja)
      .slice(0, 5)
  }, [jaz])

  function nastaviLokacijo(lokacija) {
    setJaz(lokacija)
    setStanje('najdeno')
    setNapaka('')
  }

  // Lokacija prek omrežja/GPS. Lastna časovna omejitev poskrbi, da uporabnik vedno dobi odgovor,
  // tudi če brskalnik (npr. pri blokirani lokaciji) sploh ne pokliče povratne funkcije.
  function najdi() {
    if (!navigator.geolocation) {
      napakaLokacije('Tvoj brskalnik ne podpira določanja lokacije.')
      return
    }
    setStanje('iscem')
    setNapaka('')
    let koncano = false
    const varovalo = setTimeout(() => {
      if (!koncano) {
        koncano = true
        napakaLokacije(NAPAKE[3])
      }
    }, 10000)
    navigator.geolocation.getCurrentPosition(
      (poz) => {
        clearTimeout(varovalo)
        koncano = true
        nastaviLokacijo({ lat: poz.coords.latitude, lng: poz.coords.longitude })
      },
      (e) => {
        clearTimeout(varovalo)
        if (koncano) return
        koncano = true
        napakaLokacije(NAPAKE[e.code] ?? NAPAKE[2])
      },
      { enableHighAccuracy: false, timeout: 9000, maximumAge: 300000 },
    )
  }

  function napakaLokacije(besedilo) {
    setStanje('napaka')
    setNapaka(besedilo)
  }

  return (
    <>
      <section className="domov-uvod">
        <div className="vsebnik domov-uvod__vrstica">
          <div>
            <h1>Najbližje parkirišče v nekaj sekundah</h1>
            <p className="uvod">
              Parkiraj prebere tvojo lokacijo in pokaže najbližja parkirišča izmed {parkirisca.length.toLocaleString('sl')}{' '}
              javnih parkirišč po vsej Sloveniji – brez izbiranja kraja ali izhodišča.
            </p>
            <Gumb onClick={najdi} disabled={stanje === 'iscem'}>
              {stanje === 'iscem' ? 'Iščem tvojo lokacijo …' : 'Najdi mi parking'}
            </Gumb>
            <div className="domov__stanje" aria-live="polite">
              {stanje === 'napaka' ? (
                <Sporocilo vrsta="napaka">
                  {napaka} <strong>Klikni na zemljevid tam, kjer si,</strong> in pokažem najbližja parkirišča.
                </Sporocilo>
              ) : (
                <p className="domov__namig">
                  {stanje === 'najdeno'
                    ? 'Lokacija ni prava? Klikni na zemljevid, kjer si.'
                    : 'Lahko pa klikneš na zemljevid tam, kjer si.'}
                </p>
              )}
            </div>
          </div>
          <Zemljevid
            parkirisca={najblizja}
            vsa={parkirisca}
            jaz={jaz}
            izbranoId={najblizja[0]?.id}
            onIzberi={odpri}
            onKlik={nastaviLokacijo}
            visina={320}
            oznakaZemljevida="Zemljevid parkirišč"
          />
        </div>
      </section>

      <section className="vsebnik stran" aria-labelledby="rezultati">
        <h2 id="rezultati">{najblizja.length ? 'Najbližja parkirišča' : 'Kako deluje'}</h2>
        {najblizja.length > 0 ? (
          <div className="mreza">
            {najblizja.map((p, i) => (
              <ParkingKartica key={p.id} parkirisce={p} stevilka={i + 1} razdalja={p.razdalja} />
            ))}
          </div>
        ) : (
          <ol className="koraki">
            <li>
              <p>
                <strong>Pritisni »Najdi mi parking«</strong> in dovoli dostop do lokacije (ali klikni na zemljevid).
              </p>
            </li>
            <li>
              <p>
                <strong>Poglej najbližja parkirišča</strong> – razdalja, čas vožnje, cena in število mest.
              </p>
            </li>
            <li>
              <p>
                <strong>Izberi parkirišče</strong> in se s klikom na »Pelji me tja« odpelji do njega.
              </p>
            </li>
          </ol>
        )}
      </section>
    </>
  )
}

export default Domov
