export const PRAZEN_FILTER = {
  iskanje: '',
  kategorija: '',
  kraj: '',
  polnilnica: false,
  samoProsta: false,
  razvrsti: 'naziv',
}

// Filtriranje in razvrščanje testnih podatkov (kasneje bo to opravila poizvedba v bazi).
export function filtriraj(seznam, f) {
  const niz = f.iskanje.trim().toLowerCase()
  const rezultat = seznam.filter(
    (p) =>
      (!niz || `${p.naziv} ${p.naslov} ${p.kraj}`.toLowerCase().includes(niz)) &&
      (!f.kategorija || p.kategorija === f.kategorija) &&
      (!f.kraj || p.kraj === f.kraj) &&
      (!f.polnilnica || p.polnilnica) &&
      (!f.samoProsta || p.prostaMesta > 0),
  )
  const primerjaj = {
    naziv: (a, b) => a.naziv.localeCompare(b.naziv, 'sl'),
    cena: (a, b) => a.cenaNaUro - b.cenaNaUro,
    prosta: (a, b) => b.prostaMesta - a.prostaMesta,
  }[f.razvrsti]
  return [...rezultat].sort(primerjaj)
}
