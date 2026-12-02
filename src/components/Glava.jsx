import { Link } from 'react-router-dom'
import Navigacija from './Navigacija'
import logo from '../assets/logo.svg'
import './Glava.css'

function Glava() {
  return (
    <header className="glava">
      <div className="vsebnik glava__vrstica">
        <Link to="/" className="glava__logo">
          <img src={logo} alt="" width="36" height="36" />
          <span>Parkiraj</span>
        </Link>
        <Navigacija />
      </div>
    </header>
  )
}

export default Glava
