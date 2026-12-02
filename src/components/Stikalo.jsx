import { useId } from 'react'
import './Stikalo.css'

// Potrditveno polje (checkbox) z oznako.
function Stikalo({ oznaka, ...ostalo }) {
  const id = useId()
  return (
    <div className="stikalo">
      <input type="checkbox" id={id} className="stikalo__vnos" {...ostalo} />
      <label htmlFor={id}>{oznaka}</label>
    </div>
  )
}

export default Stikalo
