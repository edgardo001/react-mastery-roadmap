import { useAuthStore } from './stores/authStore';
import { useCartStore } from './stores/cartStore';
import { useThemeStore } from './stores/themeStore';
import { useUIStore } from './stores/uiStore';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import ThemeToggle from './components/ThemeToggle';
import ToastContainer from './components/ToastContainer';

function DemoContent() {
  const { isAuthenticated, login, logout, user } = useAuthStore();
  const { products, addItem, items, getTotal, getItemCount } = useCartStore();
  const addToast = useUIStore(s => s.addToast);

  return (
    <div className="container">
      <h1>Estado Global con Zustand</h1>
      <p className="subtitle">Demostración de authStore, cartStore, themeStore y uiStore trabajando juntos</p>

      <div className="card-grid">
        <div className="card">
          <h3>Auth</h3>
          <div className="value">{isAuthenticated ? '✓' : '✗'}</div>
          <div className="desc">{isAuthenticated ? `Conectado como ${user?.name}` : 'No autenticado'}</div>
        </div>
        <div className="card">
          <h3>Carrito</h3>
          <div className="value">{getItemCount()}</div>
          <div className="desc">${getTotal().toFixed(2)} total</div>
        </div>
        <div className="card">
          <h3>Toasts</h3>
          <div className="value">
            <button className="btn btn-primary btn-sm" onClick={() => addToast('Notificación de prueba', 'info')}>Mostrar</button>
          </div>
          <div className="desc">3s de duración</div>
        </div>
        <div className="card">
          <h3>Tema</h3>
          <div className="value"><ThemeToggle /></div>
          <div className="desc">Persiste en localStorage</div>
        </div>
      </div>

      <div className="store-section">
        <h2>Autenticación</h2>
        {isAuthenticated ? (
          <div className="btn-group">
            <span style={{ padding: '0.5rem 0', color: '#22c55e' }}>✅ Sesión activa</span>
            <button className="btn btn-danger" onClick={logout}>Cerrar sesión</button>
          </div>
        ) : (
          <div className="btn-group">
            <button className="btn btn-primary" onClick={() => { login('demo@example.com', '123456'); addToast('Inicio de sesión exitoso', 'success'); }}>
              Iniciar sesión (demo)
            </button>
          </div>
        )}
      </div>

      <div className="store-section">
        <h2>Productos</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem' }}>
          {products.map(p => (
            <div key={p.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{p.name}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>${p.price}</div>
              </div>
              <button className="btn btn-primary btn-sm" onClick={() => { addItem(p.id); addToast(`${p.name} añadido al carrito`, 'success'); }}>
                +
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const darkMode = useThemeStore(s => s.darkMode);

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Navbar />
      <DemoContent />
      <CartDrawer />
      <ToastContainer />
    </div>
  );
}
