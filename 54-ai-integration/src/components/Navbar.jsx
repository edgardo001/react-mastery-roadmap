import { NavLink } from 'react-router-dom'
import { MessageSquare, BookOpen, Sliders, FlaskConical } from 'lucide-react'

const links = [
  { to: '/', icon: MessageSquare, label: 'Chat' },
  { to: '/rag', icon: BookOpen, label: 'Documentos' },
  { to: '/presets', icon: Sliders, label: 'Presets' },
  { to: '/playground', icon: FlaskConical, label: 'Playground' },
]

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">AI Integration</div>
      <div className="nav-links">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
