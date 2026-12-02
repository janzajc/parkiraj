import './Kartica.css'

// Ovojnica z obrobo in senco; vsebino prejme prek children.
function Kartica({ children, as: Element = 'div', className = '' }) {
  return <Element className={`kartica ${className}`.trim()}>{children}</Element>
}

export default Kartica
