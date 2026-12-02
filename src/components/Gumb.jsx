import { Link } from 'react-router-dom'
import './Gumb.css'

// Ponovno uporaben gumb. Če prejme "to", se izriše kot povezava (Link), če "href" kot zunanja povezava.
function Gumb({ children, varianta = 'glavni', to, href, type = 'button', sirok = false, ...ostalo }) {
  const razred = `gumb gumb--${varianta}${sirok ? ' gumb--sirok' : ''}`

  if (to) {
    return (
      <Link to={to} className={razred} {...ostalo}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={razred} target="_blank" rel="noopener noreferrer" {...ostalo}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} className={razred} {...ostalo}>
      {children}
    </button>
  )
}

export default Gumb
