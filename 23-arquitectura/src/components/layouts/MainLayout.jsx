import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { useAuth } from '../../features/auth/hooks/useAuth';

const navItems = [
  { path: '/', label: 'Dashboard', icon: '📊' },
  { path: '/users', label: 'Usuarios', icon: '👥' },
];

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = useAuthStore(s => s.user);
  const { logout } = useAuth();

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">🏗️ Arquitectura</div>
        <ul className="sidebar-nav">
          {navItems.map(item => (
            <li key={item.path}>
              <a
                href={item.path}
                className={location.pathname === item.path ? 'active' : ''}
                onClick={e => { e.preventDefault(); navigate(item.path); }}
              >
                {item.icon} {item.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>
      <div className="main-content">
        <div className="topbar">
          <div className="topbar-user">👤 {user?.name || 'Usuario'}</div>
          <div className="topbar-actions">
            <button className="topbar-btn" onClick={logout}>Cerrar Sesión</button>
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
