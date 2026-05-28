import { NavLink, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">🔐 Login Básico</div>
      <div className="navbar-nav">
        {user && <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>Dashboard</NavLink>}
        {user && <NavLink to="/profile" className={({ isActive }) => isActive ? 'active' : ''}>Perfil</NavLink>}
      </div>
      <div className="navbar-right">
        {user ? (
          <>
            <span className="navbar-user">{user.name}</span>
            <button className="auth-btn" onClick={handleLogout}>Cerrar Sesión</button>
          </>
        ) : (
          <>
            <NavLink to="/login"><button className="auth-btn auth-btn-outline">Ingresar</button></NavLink>
            <NavLink to="/register"><button className="auth-btn">Registrarse</button></NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
