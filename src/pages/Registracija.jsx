import { useState } from 'react'
import { Link } from 'react-router-dom'
import PrijavaOkvir from '../components/PrijavaOkvir'
import VnosnoPolje from '../components/VnosnoPolje'
import Stikalo from '../components/Stikalo'
import Gumb from '../components/Gumb'
import Sporocilo from '../components/Sporocilo'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Registracija() {
  const [v, setV] = useState({ ime: '', email: '', registrska: '', geslo: '', ponovi: '', pogoji: false })
  const [napake, setNapake] = useState({})
  const [sporocilo, setSporocilo] = useState(null)

  const nastavi = (polje) => (e) => setV({ ...v, [polje]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  function oddaj(e) {
    e.preventDefault()
    const n = {}
    if (v.ime.trim().length < 2) n.ime = 'Vpiši ime in priimek.'
    if (!EMAIL.test(v.email)) n.email = 'Vpiši veljaven e-poštni naslov.'
    if (v.geslo.length < 8) n.geslo = 'Geslo mora imeti vsaj 8 znakov.'
    if (v.ponovi !== v.geslo) n.ponovi = 'Gesli se ne ujemata.'
    if (!v.pogoji) n.pogoji = 'Za registracijo se moraš strinjati s pogoji uporabe.'
    setNapake(n)
    setSporocilo(
      Object.keys(n).length
        ? { vrsta: 'napaka', besedilo: n.pogoji && Object.keys(n).length === 1 ? n.pogoji : 'Obrazec vsebuje napake. Popravi označena polja.' }
        : { vrsta: 'info', besedilo: 'Registracija bo delovala po povezavi z bazo uporabnikov.' },
    )
  }

  return (
    <PrijavaOkvir naslov="Registracija">
      <form noValidate onSubmit={oddaj}>
        <VnosnoPolje oznaka="Ime in priimek" autoComplete="name" value={v.ime} onChange={nastavi('ime')} napaka={napake.ime} />
        <VnosnoPolje oznaka="E-pošta" vrsta="email" autoComplete="email" value={v.email} onChange={nastavi('email')} napaka={napake.email} />
        <VnosnoPolje oznaka="Registrska številka" value={v.registrska} onChange={nastavi('registrska')} pomoc="Neobvezno, npr. CE AB-123" />
        <VnosnoPolje oznaka="Geslo" vrsta="password" autoComplete="new-password" value={v.geslo} onChange={nastavi('geslo')} napaka={napake.geslo} pomoc="Vsaj 8 znakov." />
        <VnosnoPolje oznaka="Ponovi geslo" vrsta="password" autoComplete="new-password" value={v.ponovi} onChange={nastavi('ponovi')} napaka={napake.ponovi} />
        <Stikalo oznaka="Strinjam se s pogoji uporabe" checked={v.pogoji} onChange={nastavi('pogoji')} />
        {sporocilo && <Sporocilo vrsta={sporocilo.vrsta}>{sporocilo.besedilo}</Sporocilo>}
        <Gumb type="submit" sirok>
          Ustvari račun
        </Gumb>
      </form>
      <p className="prijava-okvir__opomba">
        Že imaš račun? <Link to="/prijava">Prijavi se</Link>
      </p>
    </PrijavaOkvir>
  )
}

export default Registracija
