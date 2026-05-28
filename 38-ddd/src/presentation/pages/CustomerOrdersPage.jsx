import { useState } from 'react';
import { useCustomerOrders } from '../hooks/useCustomerOrders';

export function CustomerOrdersPage() {
  const { customer, orders, notifications, placeOrder, products } = useCustomerOrders();
  const [cart, setCart] = useState({});

  const toggleProduct = (id) => {
    setCart(prev => {
      const next = { ...prev };
      if (next[id]) delete next[id];
      else next[id] = { productId: id, quantity: 1 };
      return next;
    });
  };

  const setQty = (id, quantity) => {
    setCart(prev => ({
      ...prev,
      [id]: { ...prev[id], quantity: Math.max(1, quantity) },
    }));
  };

  const handlePlaceOrder = async () => {
    const items = Object.values(cart);
    if (items.length === 0) return;
    await placeOrder(items);
    setCart({});
  };

  const cartTotal = Object.values(cart).reduce((s, item) => {
    const p = products[item.productId];
    return s + (p ? p.price * item.quantity : 0);
  }, 0);

  return (
    <div>
      <h1>Domain-Driven Design</h1>
      <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
        DDD con Value Objects, Entities, Aggregates, Repositories y Domain Events.
      </p>

      {notifications.map((n, i) => (
        <div key={i} className="success" style={{ marginBottom: '0.5rem', background: '#14532d', padding: '0.5rem 1rem', borderRadius: 6 }}>
          {n}
        </div>
      ))}

      <div className="card">
        <h2>{customer.name}</h2>
        <p style={{ color: '#94a3b8' }}>Email: {customer.email.toString()}</p>
        <p>Puntos de fidelidad: <strong>{customer.loyaltyPoints}</strong></p>
      </div>

      <div className="card">
        <h3>Productos</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
          {Object.values(products).map(p => (
            <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', background: '#1e293b', padding: '0.5rem', borderRadius: 6 }}>
              <input type="checkbox" checked={!!cart[p.id]} onChange={() => toggleProduct(p.id)} />
              {p.name} — ${p.price}
            </label>
          ))}
        </div>

        {Object.values(cart).map(item => {
          const p = products[item.productId];
          if (!p) return null;
          return (
            <div key={item.productId} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span>{p.name}</span>
              <input type="number" value={item.quantity} onChange={e => setQty(item.productId, +e.target.value)}
                style={{ width: 60 }} min="1" />
              <span style={{ color: '#94a3b8' }}>${p.price * item.quantity}</span>
            </div>
          );
        })}

        {Object.keys(cart).length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <p><strong>Total: ${cartTotal}</strong></p>
            <button onClick={handlePlaceOrder}>Colocar Pedido</button>
          </div>
        )}
      </div>

      <div className="card">
        <h3>Órdenes ({orders.length})</h3>
        {orders.length === 0 && <p style={{ color: '#64748b' }}>Sin órdenes.</p>}
        <ul>
          {orders.map(order => (
            <li key={order.id}>
              <div>
                <strong>#{order.id}</strong>
                <span className={`tag tag-${order.status}`} style={{ marginLeft: '0.5rem' }}>{order.status}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ color: '#4ade80', fontWeight: 600 }}>${order.total}</span>
                <span style={{ color: '#64748b', fontSize: '0.75rem', display: 'block' }}>
                  {order.items.length} items
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
