import { Link, useLocation } from 'react-router-dom';
import { GitFork, Github, Home, Edit3, MousePointer } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <GitFork size={20} />
        <span>Colaboración en Tiempo Real</span>
      </div>
      <div className="navbar-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          <Home size={16} /> Inicio
        </Link>
        <Link
          to="/editor/demo-room"
          className={location.pathname.startsWith('/editor') ? 'active' : ''}
        >
          <Edit3 size={16} /> Editor
        </Link>
        <Link
          to="/demo"
          className={location.pathname === '/demo' ? 'active' : ''}
        >
          <MousePointer size={16} /> Demo Cursor
        </Link>
      </div>
    </nav>
  );
}
