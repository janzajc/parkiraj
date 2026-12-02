import { NavLink } from 'react-router-dom'
import Kartica from './Kartica'
import './PrijavaOkvir.css'

// Skupni okvir za prijavo in registracijo: zavihka in vsebina (children).
function PrijavaOkvir({ naslov, children }) {
  return (
    <section className="vsebnik stran prijava-okvir" aria-labelledby="naslov-prijave">
      <Kartica className="prijava-okvir__kartica">
        <nav className="prijava-okvir__zavihki" aria-label="Prijava ali registracija">
          <NavLink to="/prijava">Prijava</NavLink>
          <NavLink to="/registracija">Registracija</NavLink>
        </nav>
        <div className="prijava-okvir__telo">
          <h1 id="naslov-prijave">{naslov}</h1>
          {children}
        </div>
      </Kartica>
    </section>
  )
}

export default PrijavaOkvir
