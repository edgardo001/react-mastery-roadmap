import { Link } from 'react-router-dom';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export default function Navbar() {
  const { isOnline } = useOnlineStatus();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">Notas PWA</Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Inicio</Link>
          <Link to="/settings" className="nav-link">Ajustes</Link>
        </div>
        <span className={`status-badge ${isOnline ? 'online' : 'offline'}`}>
          {isOnline ? 'En línea' : 'Sin conexión'}
        </span>
      </div>
    </nav>
  );
}
