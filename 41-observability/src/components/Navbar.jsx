import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Inicio' },
  { to: '/monitor', label: 'Monitor' },
  { to: '/errors', label: 'Errores' },
  { to: '/vitals', label: 'Web Vitals' },
  { to: '/logs', label: 'Logs' },
];

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <span className="navbar-brand">Observabilidad</span>
      <div className="navbar-links">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={location.pathname === link.to ? 'active' : ''}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
