import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">🍪 Cookie Auth</div>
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
          <NavLink to="/login"><button className="auth-btn auth-btn-outline">Ingresar</button></NavLink>
        )}
      </div>
    </nav>
  );
}
