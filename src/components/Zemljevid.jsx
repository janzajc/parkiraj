import { useEffect, useMemo } from 'react'
import { MapContainer, Marker, TileLayer, Tooltip, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './Zemljevid.css'

const ikonaParkirisca = (oznaka, izbrano) =>
  L.divIcon({
    className: '',
    html: `<span class="zemljevid__oznaka${izbrano ? ' zemljevid__oznaka--izbrana' : ''}">${oznaka}</span>`,
    iconSize: izbrano ? [40, 40] : [32, 32],
  })

const ikonaJaz = L.divIcon({
  className: '',
  html: '<span class="zemljevid__jaz"></span>',
  iconSize: [20, 20],
})

// Ob vsaki spremembi točk prilagodi pogled, da so vidne vse.
function PrilagodiPogled({ tocke }) {
  const map = useMap()
  useEffect(() => {
    if (!tocke.length) return
    if (tocke.length === 1) {
      map.setView(tocke[0], 16)
    } else {
      map.fitBounds(L.latLngBounds(tocke), { padding: [40, 40], maxZoom: 16 })
    }
  }, [map, tocke])
  return null
}

const polmerPike = (zoom) => (zoom < 10 ? 2 : zoom < 13 ? 3.5 : zoom < 15 ? 5 : 7)

// Vsa parkirišča kot majhne pike, narisane na platno (hitro tudi za več tisoč točk).
function VsePike({ parkirisca, onIzberi }) {
  const map = useMap()
  useEffect(() => {
    const platno = L.canvas({ padding: 0.3 })
    const skupina = L.layerGroup().addTo(map)
    const polmer = polmerPike(map.getZoom())
    for (const p of parkirisca) {
      const pika = L.circleMarker([p.lat, p.lng], {
        renderer: platno,
        radius: polmer,
        color: '#ffffff',
        weight: 1,
        fillColor: '#1f6f54',
        fillOpacity: 0.85,
        bubblingMouseEvents: false,
      })
      pika.bindTooltip(p.naziv, { direction: 'top' })
      if (onIzberi) pika.on('click', () => onIzberi(p.id))
      skupina.addLayer(pika)
    }
    const obZoomu = () => {
      const r = polmerPike(map.getZoom())
      skupina.eachLayer((pika) => pika.setRadius(r))
    }
    map.on('zoomend', obZoomu)
    return () => {
      map.off('zoomend', obZoomu)
      skupina.remove()
    }
  }, [map, parkirisca, onIzberi])
  return null
}

// Posreduje klik na zemljevid (npr. za ročno izbiro lokacije).
function KlikNaZemljevid({ onKlik }) {
  useMapEvents({ click: (e) => onKlik({ lat: e.latlng.lat, lng: e.latlng.lng }) })
  return null
}

// Zemljevid OpenStreetMap z oštevilčenimi parkirišči, (neobvezno) pikami vseh parkirišč in lokacijo uporabnika.
function Zemljevid({ parkirisca, vsa, jaz, izbranoId, onIzberi, onKlik, visina = 360, oznakaZemljevida }) {
  const tocke = useMemo(
    () => [...parkirisca.map((p) => [p.lat, p.lng]), ...(jaz ? [[jaz.lat, jaz.lng]] : [])],
    [parkirisca, jaz],
  )

  return (
    <div className={`zemljevid${onKlik ? ' zemljevid--izbira' : ''}`} style={{ height: visina }} role="region" aria-label={oznakaZemljevida}>
      <MapContainer center={[46.15, 14.9]} zoom={8} scrollWheelZoom className="zemljevid__karta">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        {vsa && <VsePike parkirisca={vsa} onIzberi={onIzberi} />}
        {parkirisca.map((p, i) => (
          <Marker
            key={p.id}
            position={[p.lat, p.lng]}
            icon={ikonaParkirisca(i + 1, p.id === izbranoId)}
            title={p.naziv}
            alt={p.naziv}
            zIndexOffset={p.id === izbranoId ? 1000 : 0}
            eventHandlers={onIzberi ? { click: () => onIzberi(p.id) } : undefined}
          >
            <Tooltip direction="top" offset={[0, -16]}>
              {p.naziv}
            </Tooltip>
          </Marker>
        ))}
        {jaz && <Marker position={[jaz.lat, jaz.lng]} icon={ikonaJaz} title="Tvoja lokacija" alt="Tvoja lokacija" zIndexOffset={2000} />}
        <PrilagodiPogled tocke={tocke} />
        {onKlik && <KlikNaZemljevid onKlik={onKlik} />}
      </MapContainer>
    </div>
  )
}

export default Zemljevid
