import { useState } from 'react'
import { Link } from 'react-router-dom'
import PrijavaOkvir from '../components/PrijavaOkvir'
import VnosnoPolje from '../components/VnosnoPolje'
import Stikalo from '../components/Stikalo'
import Gumb from '../components/Gumb'
import Sporocilo from '../components/Sporocilo'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Prijava() {
  const [v, setV] = useState({ email: '', geslo: '', zapomni: false })
  const [napake, setNapake] = useState({})
  const [sporocilo, setSporocilo] = useState(null)

  const nastavi = (polje) => (e) => setV({ ...v, [polje]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  function oddaj(e) {
    e.preventDefault()
    const n = {}
    if (!EMAIL.test(v.email)) n.email = 'Vpiši veljaven e-poštni naslov.'
    if (!v.geslo) n.geslo = 'Vpiši geslo.'
    setNapake(n)
    setSporocilo(
      Object.keys(n).length
        ? { vrsta: 'napaka', besedilo: 'Prijava ni uspela. Preveri označena polja.' }
        : { vrsta: 'info', besedilo: 'Prijava bo delovala po povezavi z bazo uporabnikov.' },
    )
  }

  return (
    <PrijavaOkvir naslov="Prijava">
      <form noValidate onSubmit={oddaj}>
        <VnosnoPolje oznaka="E-pošta" vrsta="email" autoComplete="email" value={v.email} onChange={nastavi('email')} napaka={napake.email} />
        <VnosnoPolje oznaka="Geslo" vrsta="password" autoComplete="current-password" value={v.geslo} onChange={nastavi('geslo')} napaka={napake.geslo} />
        <Stikalo oznaka="Zapomni si me" checked={v.zapomni} onChange={nastavi('zapomni')} />
        {sporocilo && <Sporocilo vrsta={sporocilo.vrsta}>{sporocilo.besedilo}</Sporocilo>}
        <Gumb type="submit" sirok>
          Prijava
        </Gumb>
      </form>
      <p className="prijava-okvir__opomba">
        Še nimaš računa? <Link to="/registracija">Registriraj se</Link>
      </p>
    </PrijavaOkvir>
  )
}

export default Prijava
