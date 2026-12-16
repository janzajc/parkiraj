# Parkiraj

**Parkiraj** je spletna aplikacija, ki voznikom v nekaj sekundah pokaže najbližja prosta parkirišča. Aplikacija prebere lokacijo naprave, parkirišča razvrsti po razdalji in pri vsakem prikaže oceno časa vožnje, ceno, zasedenost ter gumb za navigacijo do njega. Prikaže jih na zemljevidu OpenStreetMap.

## Ciljni uporabniki

- **Vozniki v mestih**, ki iščejo prosto parkirno mesto blizu cilja.
- **Obiskovalci in turisti**, ki kraja ne poznajo in ne vedo, kje so parkirišča.
- **Vozniki električnih vozil**, ki potrebujejo parkirišče s polnilnico.
- **Upravljavci parkirišč**, ki bodo lahko dodajali in urejali podatke o svojih parkiriščih.

## Načrtovane funkcionalnosti

- [x] Iskanje najbližjih prostih parkirišč glede na lokacijo (gumb »Najdi mi parking«)
- [x] Zemljevid z označenimi parkirišči in lokacijo uporabnika
- [x] Izračun razdalje in ocena časa vožnje
- [x] Seznam parkirišč z iskanjem, filtriranjem (kategorija, kraj, polnilnica, prosta mesta) in razvrščanjem
- [x] Podrobnosti parkirišča z gumbom »Pelji me tja« (navigacija v Google Zemljevidih)
- [x] Obrazec za dodajanje in urejanje parkirišča (videz in preverjanje vnosa)
- [x] Prijava in registracija uporabnikov (videz in preverjanje vnosa)
- [ ] Shranjevanje podatkov v bazo in prijava z uporabniškim računom
- [ ] Zasedenost parkirišč v živo
- [ ] Priljubljena parkirišča in zgodovina parkiranj
- [ ] Števec časa in stroškov parkiranja

## Strani

| Pot | Stran | Opis |
| --- | --- | --- |
| `/` | Domov | Gumb »Najdi mi parking«, zemljevid in tri najbližja prosta parkirišča |
| `/parkirisca` | Seznam parkirišč | Mreža kartic z iskanjem, filtri in zemljevidom zadetkov |
| `/parkirisca/:id` | Podrobnosti | Podatki o parkirišču, zemljevid, navigacija, urejanje |
| `/parkirisca/novo` | Dodaj parkirišče | Obrazec za novo parkirišče |
| `/parkirisca/:id/uredi` | Uredi parkirišče | Isti obrazec, izpolnjen s podatki izbranega parkirišča |
| `/prijava` | Prijava | Obrazec za prijavo |
| `/registracija` | Registracija | Obrazec za registracijo |
| `*` | 404 | Stran za neobstoječe naslove |

## Tehnologije

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) za usmerjanje
- [Leaflet](https://leafletjs.com/) in [React Leaflet](https://react-leaflet.js.org/) z zemljevidom [OpenStreetMap](https://www.openstreetmap.org/)
- [Oxlint](https://oxc.rs/) za preverjanje kode

## Struktura projekta

```
src/
├── assets/       slike in ikone (SVG)
├── components/   ponovno uporabne komponente (Gumb, Kartica, VnosnoPolje, Zemljevid …)
├── data/         testni podatki (12 parkirišč)
├── layouts/      skupna postavitev (Layout z glavo, nogo in Outlet)
├── pages/        strani aplikacije
├── utils/        pomožne funkcije (razdalja, filtriranje, zasedenost)
├── App.jsx       poti (React Router)
├── index.css     CSS spremenljivke in skupni slogi
└── main.jsx      vstopna točka
```

## Namestitev in zagon

Potrebuješ [Node.js](https://nodejs.org/) (različica 20 ali novejša).

```bash
# 1. Namesti odvisnosti
npm install

# 2. Zaženi razvojni strežnik
npm run dev
```

Aplikacija se odpre na naslovu, ki ga izpiše ukaz (običajno http://localhost:5173).

Drugi ukazi:

```bash
npm run lint     # preveri kodo
npm run build    # izdela produkcijsko različico v mapo dist
npm run preview  # zažene izdelano produkcijsko različico
```

> Brskalnik dovoli dostop do lokacije le na naslovu `localhost` ali prek povezave `https`. Če lokacije ni mogoče določiti (npr. računalnik brez GPS), lahko na domači strani klikneš na zemljevid tam, kjer si.

## Objava

Aplikacija se ob vsaki spremembi na veji `main` samodejno izdela in objavi na GitHub Pages (`.github/workflows/deploy.yml`):
https://janzajc.github.io/parkiraj/

## Opomba o podatkih

Aplikacija vsebuje vsa javna parkirišča v Sloveniji (16.060) iz [OpenStreetMap](https://www.openstreetmap.org/copyright) (© sodelavci OpenStreetMap, licenca ODbL). Zasebna parkirišča in parkirišča z dovolilnico so izpuščena. Vsakemu parkirišču so pripisani najbližji kraj, mesto in ulica, polnilnica pa, če je v bližini polnilna postaja.

Podatke osvežiš z ukazom:

```bash
node scripts/pripravi-parkirisca.mjs
```

Slika vsakega parkirišča je satelitski posnetek njegove lokacije (Esri World Imagery), razen če ima parkirišče v OpenStreetMap pravo fotografijo.

OpenStreetMap ne pozna trenutne zasedenosti, zato aplikacija prikaže število mest (če je znano), ne pa prostih mest. Obrazci podatke preverijo, ne shranijo pa jih, dokler aplikacija ni povezana z bazo.
