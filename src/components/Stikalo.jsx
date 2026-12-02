import { useId } from 'react'
import './Stikalo.css'

// Potrditveno polje (checkbox) z oznako in neobveznim sporočilom o napaki.
function Stikalo({ oznaka, napaka, ...ostalo }) {
  const id = useId()
  return (
    <div>
      <div className="stikalo">
        <input
          type="checkbox"
          id={id}
          className="stikalo__vnos"
          aria-invalid={napaka ? true : undefined}
          aria-describedby={napaka ? `${id}-napaka` : undefined}
          {...ostalo}
        />
        <label htmlFor={id}>{oznaka}</label>
      </div>
      {napaka && (
        <p id={`${id}-napaka`} className="polje__napaka" role="alert">
          {napaka}
        </p>
      )}
    </div>
  )
}

export default Stikalo
