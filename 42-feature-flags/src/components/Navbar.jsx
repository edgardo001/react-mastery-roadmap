import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">⚙</span>
        <span className="navbar-title">Feature Flags</span>
      </div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Inicio
        </NavLink>
        <NavLink to="/admin" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Admin
        </NavLink>
        <NavLink to="/demo" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          Demo
        </NavLink>
      </div>
    </nav>
  );
}
