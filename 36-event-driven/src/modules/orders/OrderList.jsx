import { useState, useEffect } from 'react';
import { eventBus } from '../../shared/lib/EventBus';
import { OrderPlaced } from '../../events/UserEvents';

export function OrderList() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const unsub = eventBus.subscribe(OrderPlaced.TYPE, (event) => {
      setOrders(prev => [...prev, event]);
    });
    return unsub;
  }, []);

  return (
    <div>
      <h3>Órdenes ({orders.length})</h3>
      {orders.length === 0 && <p style={{ color: '#64748b' }}>No hay órdenes aún.</p>}
      <ul>
        {orders.map(order => (
          <li key={order.orderId}>
            <strong>#{order.orderId}</strong> — ${order.total} ({order.items.length} items)
            <span style={{ color: '#64748b', fontSize: '0.75rem', marginLeft: '0.5rem' }}>
              {order.timestamp.toLocaleTimeString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
