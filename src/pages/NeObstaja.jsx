import { Link } from 'react-router-dom'
import './NeObstaja.css'

function NeObstaja() {
  return (
    <section className="vsebnik stran ne-obstaja">
      <p className="ne-obstaja__koda" aria-hidden="true">404</p>
      <h1>Te strani ni mogoče najti</h1>
      <p className="uvod">Naslov, ki ste ga vpisali, ne obstaja ali je bil odstranjen.</p>
      <Link to="/" className="gumb gumb--glavni">
        Nazaj na domačo stran
      </Link>
    </section>
  )
}

export default NeObstaja
