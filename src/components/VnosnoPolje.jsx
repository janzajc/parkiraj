import { useId } from 'react'
import './VnosnoPolje.css'

// Vnosno polje z oznako (label), pomočjo in prostorom za sporočilo o napaki.
// vrsta="textarea" izriše večvrstično polje, vrsta="select" izbirni seznam (moznosti).
function VnosnoPolje({ oznaka, napaka, pomoc, vrsta = 'text', moznosti = [], ...ostalo }) {
  const id = useId()
  const idNapake = `${id}-napaka`
  const idPomoci = `${id}-pomoc`
  const opis = [pomoc && idPomoci, napaka && idNapake].filter(Boolean).join(' ') || undefined
  const skupno = {
    id,
    className: `polje__vnos${napaka ? ' polje__vnos--napaka' : ''}`,
    'aria-invalid': napaka ? true : undefined,
    'aria-describedby': opis,
    ...ostalo,
  }

  let vnos
  if (vrsta === 'textarea') {
    vnos = <textarea rows="4" {...skupno} />
  } else if (vrsta === 'select') {
    vnos = (
      <select {...skupno}>
        {moznosti.map((m) => (
          <option key={m.vrednost} value={m.vrednost}>
            {m.naziv}
          </option>
        ))}
      </select>
    )
  } else {
    vnos = <input type={vrsta} {...skupno} />
  }

  return (
    <div className="polje">
      <label htmlFor={id} className="polje__oznaka">
        {oznaka}
      </label>
      {vnos}
      {pomoc && (
        <p id={idPomoci} className="polje__pomoc">
          {pomoc}
        </p>
      )}
      <p id={idNapake} className="polje__napaka" role="alert">
        {napaka}
      </p>
    </div>
  )
}

export default VnosnoPolje
