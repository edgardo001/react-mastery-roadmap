import { useAuthStore } from '../stores/authStore';
import { useCartStore } from '../stores/cartStore';
import { useUIStore } from '../stores/uiStore';
import { useThemeStore } from '../stores/themeStore';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const getItemCount = useCartStore(s => s.getItemCount);
  const toggleCart = useUIStore(s => s.toggleCart);
  const darkMode = useThemeStore(s => s.darkMode);

  return (
    <nav className="navbar">
      <div className="navbar-brand">🏪 GlobalStore</div>
      <div className="navbar-actions">
        {isAuthenticated ? (
          <>
            <span className="navbar-user">👤 {user?.name}</span>
            <button className="btn btn-secondary btn-sm" onClick={logout}>Salir</button>
          </>
        ) : (
          <span className="navbar-user">Invitado</span>
        )}
        <div className="navbar-cart" onClick={toggleCart}>
          🛒
          {getItemCount() > 0 && <span className="cart-badge">{getItemCount()}</span>}
        </div>
      </div>
    </nav>
  );
}
