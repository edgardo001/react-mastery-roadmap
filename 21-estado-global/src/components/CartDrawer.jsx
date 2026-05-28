import { useCartStore } from '../stores/cartStore';
import { useUIStore } from '../stores/uiStore';

export default function CartDrawer() {
  const { items, updateQuantity, removeItem, clearCart } = useCartStore();
  const getTotal = useCartStore(s => s.getTotal);
  const { cartOpen, setCartOpen, addToast } = useUIStore();

  if (!cartOpen) return null;

  return (
    <>
      <div className="drawer-overlay" onClick={() => setCartOpen(false)} />
      <div className="drawer">
        <div className="drawer-header">
          <h2>Carrito ({items.length} productos)</h2>
          <button className="btn btn-secondary btn-sm" onClick={() => setCartOpen(false)}>✕</button>
        </div>
        {items.length === 0 ? (
          <p style={{ color: '#94a3b8', textAlign: 'center', padding: '2rem 0' }}>El carrito está vacío</p>
        ) : (
          <>
            {items.map(item => (
              <div key={item.id} className="cart-item">
                <div>
                  <div style={{ fontWeight: 500 }}>{item.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b' }}>${item.price}</div>
                </div>
                <div className="cart-item-qty">
                  <button className="btn btn-secondary btn-sm" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button className="btn btn-secondary btn-sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  <button className="btn btn-danger btn-sm" onClick={() => { removeItem(item.id); addToast(`${item.name} eliminado`, 'error'); }}>✕</button>
                </div>
              </div>
            ))}
            <div className="cart-total">
              <span>Total</span>
              <span>${getTotal().toFixed(2)}</span>
            </div>
            <div className="btn-group" style={{ marginTop: '1rem' }}>
              <button className="btn btn-primary" onClick={() => { clearCart(); addToast('Compra realizada', 'success'); setCartOpen(false); }}>Comprar</button>
              <button className="btn btn-secondary" onClick={clearCart}>Vaciar</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
