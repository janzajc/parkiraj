import { Outlet } from 'react-router-dom'
import Glava from '../components/Glava'
import Noga from '../components/Noga'
import './Layout.css'

function Layout() {
  return (
    <div className="postavitev">
      <a className="preskoci" href="#vsebina">
        Preskoči na vsebino
      </a>
      <Glava />
      <main id="vsebina" className="postavitev__vsebina" tabIndex="-1">
        <Outlet />
      </main>
      <Noga />
    </div>
  )
}

export default Layout
