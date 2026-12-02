import Gumb from '../components/Gumb'
import './NeObstaja.css'

function NeObstaja() {
  return (
    <section className="vsebnik stran ne-obstaja">
      <p className="ne-obstaja__koda" aria-hidden="true">404</p>
      <h1>Te strani ni mogoče najti</h1>
      <p className="uvod">Naslov, ki ste ga vpisali, ne obstaja ali je bil odstranjen.</p>
      <Gumb to="/">Nazaj na domačo stran</Gumb>
    </section>
  )
}

export default NeObstaja
