import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { items, totalItems, totalPrice, clearCart } = useCart();

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Resumen de tu actividad</p>

      <div className="card">
        <h2>Información del Usuario</h2>
        <div className="info-row"><span className="info-label">Nombre:</span><span className="info-value">{user?.name}</span></div>
        <div className="info-row"><span className="info-label">Rol:</span><span className="info-value">{user?.role}</span></div>
        <div className="info-row"><span className="info-label">Email:</span><span className="info-value">{user?.email}</span></div>
      </div>

      <div className="card">
        <h2>Estado del Carrito</h2>
        <div className="info-row"><span className="info-label">Artículos:</span><span className="info-value">{totalItems}</span></div>
        <div className="info-row"><span className="info-label">Total:</span><span className="info-value">${totalPrice}</span></div>
        {items.length > 0 && (
          <>
            {items.map(item => (
              <div className="info-row" key={item.id}>
                <span className="info-label">{item.name}</span>
                <span className="info-value">${item.price} x {item.qty}</span>
              </div>
            ))}
            <button className="btn btn-warning" onClick={clearCart} style={{ marginTop: '1rem' }}>Vaciar Carrito</button>
          </>
        )}
      </div>
    </div>
  );
}
