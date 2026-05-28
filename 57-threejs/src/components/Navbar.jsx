import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-logo">R3F</NavLink>
      <NavLink to="/" end>Showroom</NavLink>
      <NavLink to="/configurator">Configurador</NavLink>
      <NavLink to="/particles">Partículas</NavLink>
      <NavLink to="/animated">Animaciones</NavLink>
    </nav>
  )
}
