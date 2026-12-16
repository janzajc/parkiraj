// Zračna razdalja med dvema točkama (haversine), v metrih.
export function razdalja(a, b) {
  const R = 6371000
  const r = Math.PI / 180
  const dLat = (b.lat - a.lat) * r
  const dLng = (b.lng - a.lng) * r
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

// Ocena časa vožnje: cestna razdalja ≈ 1,35 × zračna, hitrost glede na dolžino poti.
export function casVoznje(metri) {
  const km = (metri * 1.35) / 1000
  const hitrost = km < 3 ? 22 : km < 15 ? 42 : 78
  return Math.round((km / hitrost) * 60 + 1)
}

export function oblikujRazdaljo(metri) {
  if (metri < 1000) return `${Math.round(metri / 10) * 10} m`
  return `${(metri / 1000).toFixed(1).replace('.', ',')} km`
}

export function oblikujCeno(cena, placljivo) {
  if (cena === 0) return 'Brezplačno'
  if (typeof cena === 'number') return `${cena.toFixed(2).replace('.', ',')} €/h`
  return placljivo ? 'Plačljivo' : 'Cena ni znana'
}
