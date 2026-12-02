import { Link } from 'react-router-dom'
import './Noga.css'

function Noga() {
  const leto = new Date().getFullYear()
  return (
    <footer className="noga">
      <div className="vsebnik noga__vrstica">
        <p>© {leto} Parkiraj – najbližje prosto parkirišče v nekaj sekundah.</p>
        <p>
          Zemljevid: <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a> ·{' '}
          <Link to="/parkirisca">Vsa parkirišča</Link>
        </p>
      </div>
    </footer>
  )
}

export default Noga
