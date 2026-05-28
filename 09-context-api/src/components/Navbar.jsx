import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import CartWidget from './CartWidget';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <div className="navbar-brand">🛒 Context App</div>
      <div className="navbar-nav">
        <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Inicio</NavLink>
        {user && <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>}
        {user && <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>Perfil</NavLink>}
      </div>
      <div className="navbar-right">
        <CartWidget />
        <button className="theme-btn" onClick={toggleTheme} title="Cambiar tema">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        {user ? (
          <>
            <span className="navbar-user">{user.name}</span>
            <button className="auth-btn" onClick={logout}>Salir</button>
          </>
        ) : (
          <NavLink to="/login"><button className="auth-btn">Ingresar</button></NavLink>
        )}
      </div>
    </nav>
  );
}
