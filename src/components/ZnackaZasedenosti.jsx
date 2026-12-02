import './ZnackaZasedenosti.css'

import { stanjeZasedenosti } from '../utils/zasedenost'

function ZnackaZasedenosti({ prosta, vsa }) {
  const stanje = stanjeZasedenosti(prosta, vsa)
  return (
    <span className={`znacka znacka--${stanje.razred}`}>
      {stanje.besedilo} · {prosta}/{vsa}
    </span>
  )
}

export default ZnackaZasedenosti
