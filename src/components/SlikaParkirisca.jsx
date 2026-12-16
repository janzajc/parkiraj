import { useState } from 'react'
import './SlikaParkirisca.css'

const VELIKOST = 256
const PLOSCICE = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile'

// Položaj točke v slikovnih pikah na svetovnem zemljevidu pri danem zoomu (Web Mercator).
function vSlikovnePike(lat, lng, zoom) {
  const n = 2 ** zoom * VELIKOST
  const r = (lat * Math.PI) / 180
  return {
    x: ((lng + 180) / 360) * n,
    y: ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n,
  }
}

// Satelitski posnetek, sestavljen iz ploščic, s parkiriščem na sredini.
function Satelit({ p, zoom, stolpci, vrstice, className }) {
  const { x, y } = vSlikovnePike(p.lat, p.lng, zoom)
  const tx = Math.floor(x / VELIKOST)
  const ty = Math.floor(y / VELIKOST)
  const ploscice = []
  for (let dy = -vrstice; dy <= vrstice; dy++) {
    for (let dx = -stolpci; dx <= stolpci; dx++) {
      ploscice.push({ kljuc: `${dx},${dy}`, sx: tx + dx, sy: ty + dy })
    }
  }
  return (
    <div className={`satelit ${className}`} role="img" aria-label={`Satelitski posnetek: ${p.naziv}`}>
      {ploscice.map((t) => (
        <img
          key={t.kljuc}
          src={`${PLOSCICE}/${zoom}/${t.sy}/${t.sx}`}
          alt=""
          loading="lazy"
          draggable="false"
          className="satelit__ploscica"
          style={{ left: `calc(50% + ${t.sx * VELIKOST - x}px)`, top: `calc(50% + ${t.sy * VELIKOST - y}px)` }}
        />
      ))}
      <span className="satelit__oznaka" aria-hidden="true" />
    </div>
  )
}

// Slika parkirišča: prava fotografija, če obstaja in se naloži, sicer satelitski posnetek lokacije.
function SlikaParkirisca({ parkirisce, className = '', velika = false }) {
  const [napaka, setNapaka] = useState(false)
  const foto = parkirisce.fotografija && !napaka
  const slika = foto ? (
    <img src={parkirisce.slika} alt={`Fotografija: ${parkirisce.naziv}`} className={`satelit ${className}`} onError={() => setNapaka(true)} />
  ) : (
    <Satelit p={parkirisce} zoom={velika ? 18 : 17} stolpci={velika ? 2 : 1} vrstice={1} className={className} />
  )
  if (!velika) return slika
  return (
    <figure className="satelit-okvir">
      {slika}
      <figcaption className="satelit-okvir__vir">{foto ? 'Fotografija parkirišča' : 'Satelitski posnetek: Esri World Imagery'}</figcaption>
    </figure>
  )
}

export default SlikaParkirisca
