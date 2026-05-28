import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/tasks', label: 'Tareas' },
  { to: '/projects', label: 'Proyectos' },
  { to: '/users', label: 'Usuarios' },
  { to: '/api-docs', label: 'API Docs' },
]

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">DB</span>
        <span className="navbar-title">Gestor de Tareas</span>
      </div>
      <div className="navbar-links">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
          >
            {l.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
