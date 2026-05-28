import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: '🏠 Inicio', end: true },
  { to: '/login', label: '🔐 Login' },
  { to: '/dashboard', label: '📊 Dashboard' },
  { to: '/profile', label: '👤 Perfil' },
  { to: '/products/1', label: '📦 Producto 1' },
  { to: '/products/2', label: '📦 Producto 2' },
  { to: '/no-existe', label: '❌ 404 Test' },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-logo">⚛️</span>
        <span className="sidebar-title">Router App</span>
      </div>
      <nav className="sidebar-nav">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
