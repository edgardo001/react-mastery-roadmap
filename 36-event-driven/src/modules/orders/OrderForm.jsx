import { useState } from 'react';
import { eventBus } from '../../shared/lib/EventBus';
import { OrderPlaced } from '../../events/UserEvents';

let nextOrderId = 1;

const PRODUCTS = [
  { id: 1, name: 'Laptop', price: 1200 },
  { id: 2, name: 'Mouse', price: 25 },
  { id: 3, name: 'Teclado', price: 80 },
  { id: 4, name: 'Monitor', price: 350 },
];

export function OrderForm() {
  const [selected, setSelected] = useState({});

  const toggleProduct = (product) => {
    setSelected(prev => {
      const next = { ...prev };
      if (next[product.id]) delete next[product.id];
      else next[product.id] = { ...product, quantity: 1 };
      return next;
    });
  };

  const setQty = (id, qty) => {
    setSelected(prev => ({
      ...prev,
      [id]: { ...prev[id], quantity: Math.max(1, qty) },
    }));
  };

  const placeOrder = () => {
    const items = Object.values(selected);
    if (items.length === 0) return;
    const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

    eventBus.emit(OrderPlaced.TYPE, new OrderPlaced({
      orderId: nextOrderId++,
      userId: 1,
      items: items.map(i => ({ productId: i.id, name: i.name, quantity: i.quantity, unitPrice: i.price })),
      total,
    }));

    setSelected({});
  };

  const total = Object.values(selected).reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div>
      <h2>Crear Pedido</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '1rem' }}>
        {PRODUCTS.map(p => (
          <label key={p.id} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', background: '#1e293b', padding: '0.5rem', borderRadius: 6 }}>
            <input type="checkbox" checked={!!selected[p.id]} onChange={() => toggleProduct(p)} />
            {p.name} — ${p.price}
          </label>
        ))}
      </div>
      {Object.values(selected).map(item => (
        <div key={item.id} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
          <span>{item.name}</span>
          <input type="number" value={item.quantity} onChange={e => setQty(item.id, +e.target.value)}
            style={{ width: 60 }} min="1" />
          <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>${item.price * item.quantity}</span>
        </div>
      ))}
      {Object.keys(selected).length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <p><strong>Total: ${total}</strong></p>
          <button onClick={placeOrder}>Colocar Pedido</button>
        </div>
      )}
    </div>
  );
}
