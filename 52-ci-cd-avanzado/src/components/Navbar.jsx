import { NavLink } from 'react-router-dom';

const env = import.meta.env.VITE_ENV || 'development';

const envColors = {
  development: '#22c55e',
  staging: '#f59e0b',
  production: '#ef4444',
};

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">⚙️ CI/CD</span>
        <span
          className="env-badge"
          style={{ background: envColors[env] || '#6b7280' }}
        >
          {env}
        </span>
      </div>
      <div className="navbar-links">
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/pipeline">Pipeline</NavLink>
        <NavLink to="/strategies">Estrategias</NavLink>
        <NavLink to="/config">Config</NavLink>
        <NavLink to="/health">Salud</NavLink>
      </div>
    </nav>
  );
}
