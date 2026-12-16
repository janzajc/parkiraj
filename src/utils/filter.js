export const PRAZEN_FILTER = {
  iskanje: '',
  kategorija: '',
  mesto: '',
  polnilnica: false,
  brezplacno: false,
  razvrsti: 'naziv',
}

const zadnjiNull = (a, b, primerjaj) => (a == null ? (b == null ? 0 : 1) : b == null ? -1 : primerjaj(a, b))

// Filtriranje in razvrščanje seznama parkirišč.
export function filtriraj(seznam, f) {
  const niz = f.iskanje.trim().toLowerCase()
  const rezultat = seznam.filter(
    (p) =>
      (!niz || `${p.naziv} ${p.naslov} ${p.mesto}`.toLowerCase().includes(niz)) &&
      (!f.kategorija || p.kategorija === f.kategorija) &&
      (!f.mesto || p.mesto === f.mesto) &&
      (!f.polnilnica || p.polnilnica) &&
      (!f.brezplacno || p.cenaNaUro === 0),
  )
  const primerjaj = {
    naziv: (a, b) => a.naziv.localeCompare(b.naziv, 'sl'),
    mest: (a, b) => zadnjiNull(a.steviloMest, b.steviloMest, (x, y) => y - x),
  }[f.razvrsti]
  return [...rezultat].sort(primerjaj)
}
