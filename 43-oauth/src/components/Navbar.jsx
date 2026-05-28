import { Link, useNavigate } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';

export default function Navbar() {
  const { isAuthenticated, user, loginWithRedirect, logout } = useAuth0();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">OAuth 2.0</Link>
      <div className="navbar-links">
        <Link to="/">Inicio</Link>
        {isAuthenticated ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/profile">Perfil</Link>
            <Link to="/admin">Admin</Link>
            <div className="navbar-user">
              <img
                src={user?.picture}
                alt={user?.name}
                className="navbar-avatar"
              />
              <span className="navbar-name">{user?.name}</span>
            </div>
            <button
              className="btn btn-outline"
              onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
            >
              Cerrar Sesión
            </button>
          </>
        ) : (
          <button className="btn btn-primary" onClick={() => loginWithRedirect()}>
            Iniciar Sesión
          </button>
        )}
      </div>
    </nav>
  );
}
