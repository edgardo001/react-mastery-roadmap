import { useAuth } from '../infrastructure/AuthContext';

export function Navbar({ currentPage, onNavigate }) {
  const { user, isAuthenticated, logout } = useAuth();
  const pages = ['users'];

  return (
    <nav>
      {pages.map(p => (
        <a key={p} className={currentPage === p ? 'active' : ''} onClick={() => onNavigate(p)}>
          {p.charAt(0).toUpperCase() + p.slice(1)}
        </a>
      ))}
      {isAuthenticated && (
        <>
          <span>{user?.name}</span>
          <button className="secondary" onClick={logout} style={{ padding: '0.375rem 0.75rem', fontSize: '0.8rem' }}>
            Salir
          </button>
        </>
      )}
    </nav>
  );
}
