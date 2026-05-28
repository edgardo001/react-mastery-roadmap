import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <NavLink to="/">BFF Pattern</NavLink>
      </div>
      <div className="navbar-links">
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/users">Usuarios</NavLink>
        <NavLink to="/orders">Órdenes</NavLink>
      </div>
    </nav>
  );
}
