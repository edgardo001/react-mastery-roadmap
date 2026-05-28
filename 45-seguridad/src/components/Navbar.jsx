import { NavLink } from 'react-router-dom'
import { useState } from 'react'

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/xss', label: 'XSS' },
  { to: '/csp', label: 'CSP' },
  { to: '/csrf', label: 'CSRF' },
  { to: '/headers', label: 'Headers' },
  { to: '/injection', label: 'Inyección' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav style={{
      background: '#161b22',
      borderBottom: '1px solid #30363d',
      padding: '0 1.5rem',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 56,
      }}>
        <NavLink to="/" style={{
          color: '#e6edf3',
          fontWeight: 700,
          fontSize: '1.1rem',
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <span>🔒</span>
          <span>Seguridad Web</span>
        </NavLink>

        <button
          onClick={() => setOpen(!open)}
          style={{
            background: 'none',
            border: '1px solid #30363d',
            color: '#e6edf3',
            padding: '4px 12px',
            borderRadius: 6,
            cursor: 'pointer',
            display: 'none',
            fontSize: '1.2rem',
          }}
          className="mobile-menu-btn"
        >
          {open ? '✕' : '☰'}
        </button>

        <div style={{
          display: 'flex',
          gap: 4,
        }} className="nav-links">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              style={({ isActive }) => ({
                color: isActive ? '#58a6ff' : '#8b949e',
                textDecoration: 'none',
                padding: '6px 14px',
                borderRadius: 6,
                fontSize: '0.9rem',
                fontWeight: isActive ? 600 : 400,
                background: isActive ? 'rgba(88,166,255,0.1)' : 'transparent',
                transition: 'all 0.15s',
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 700px) {
          .mobile-menu-btn { display: block !important; }
          .nav-links {
            display: ${open ? 'flex' : 'none'} !important;
            flex-direction: column;
            position: absolute;
            top: 56px;
            left: 0;
            right: 0;
            background: #161b22;
            border-bottom: 1px solid #30363d;
            padding: 8px;
          }
        }
      `}</style>
    </nav>
  )
}
