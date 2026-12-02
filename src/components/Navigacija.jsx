import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Navigacija.css'

const POVEZAVE = [
  { pot: '/', naziv: 'Domov', end: true },
  { pot: '/parkirisca', naziv: 'Parkirišča', end: true },
  { pot: '/parkirisca/novo', naziv: 'Dodaj parkirišče' },
  { pot: '/prijava', naziv: 'Prijava' },
]

function Navigacija() {
  const [odprto, setOdprto] = useState(false)
  const zapri = () => setOdprto(false)

  return (
    <nav className="navigacija" aria-label="Glavna navigacija">
      <button
        type="button"
        className="navigacija__gumb"
        aria-expanded={odprto}
        aria-controls="glavni-meni"
        onClick={() => setOdprto((o) => !o)}
      >
        <span className="skrito">{odprto ? 'Zapri meni' : 'Odpri meni'}</span>
        <span className={`hamburger${odprto ? ' hamburger--odprt' : ''}`} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <ul id="glavni-meni" className={`navigacija__seznam${odprto ? ' navigacija__seznam--odprt' : ''}`}>
        {POVEZAVE.map((p) => (
          <li key={p.pot}>
            <NavLink to={p.pot} end={p.end} className="navigacija__povezava" onClick={zapri}>
              {p.naziv}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigacija
