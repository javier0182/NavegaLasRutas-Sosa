import CartWidget from './CartWidget'
import { Link, NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: '#def5e5' }}>
      <Link to="/">
        <h1>🌿 Shoku Shop 🌿</h1>
      </Link>

      <nav style={{ display: 'flex', gap: '1rem' }}>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/categoria/interior">Interior</NavLink>
        <NavLink to="/categoria/exterior">Exterior</NavLink>
        <NavLink to="/categoria/suculentas">Suculentas</NavLink>
      </nav>

      <CartWidget />
    </header>
  )
}

export default NavBar
