import './Sporocilo.css'

// Obvestilo uporabniku (napaka, uspeh ali informacija); besedilo prejme prek children.
function Sporocilo({ vrsta = 'info', children }) {
  if (!children) return null
  return (
    <div className={`sporocilo sporocilo--${vrsta}`} role={vrsta === 'napaka' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}

export default Sporocilo
