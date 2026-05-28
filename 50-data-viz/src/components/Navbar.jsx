import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/charts', label: 'Galería' },
  { to: '/d3-demo', label: 'D3.js' },
  { to: '/playground', label: 'Playground' },
]

export default function Navbar() {
  return (
    <nav className="navbar">
      <span className="navbar-brand">📊 DataViz</span>
      <div className="navbar-links">
        {links.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === '/'}
            className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
          >
            {l.label}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
