import { useState, useEffect, useCallback } from 'react';
import { eventBus } from '../../shared/lib/EventBus';
import { OrderPlaced } from '../../events/UserEvents';

export function AnalyticsPanel() {
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  const handleOrder = useCallback((event) => {
    setTotalOrders(prev => prev + 1);
    setTotalRevenue(prev => prev + event.total);
    setTotalItems(prev => prev + event.items.length);
  }, []);

  useEffect(() => {
    const unsub = eventBus.subscribe(OrderPlaced.TYPE, handleOrder);
    return unsub;
  }, [handleOrder]);

  return (
    <div>
      <h2>Analytics</h2>
      <div className="flex-row">
        <div className="card" style={{ flex: 1, textAlign: 'center' }}>
          <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Órdenes</p>
          <span className="count">{totalOrders}</span>
        </div>
        <div className="card" style={{ flex: 1, textAlign: 'center' }}>
          <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Ingresos</p>
          <span className="count">${totalRevenue}</span>
        </div>
        <div className="card" style={{ flex: 1, textAlign: 'center' }}>
          <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>Items</p>
          <span className="count">{totalItems}</span>
        </div>
      </div>
    </div>
  );
}
