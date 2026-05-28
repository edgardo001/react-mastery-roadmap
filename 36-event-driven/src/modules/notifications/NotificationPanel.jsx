import { useState, useEffect, useCallback } from 'react';
import { eventBus } from '../../shared/lib/EventBus';
import { OrderPlaced } from '../../events/UserEvents';

export function NotificationPanel() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((event) => {
    const id = Date.now();
    setToasts(prev => [...prev, {
      id,
      message: `Pedido #${event.orderId} por $${event.total} recibido.`,
      type: 'success',
    }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  useEffect(() => {
    const unsub = eventBus.subscribe(OrderPlaced.TYPE, addToast);
    return unsub;
  }, [addToast]);

  return (
    <div className="notifications">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>{t.message}</div>
      ))}
    </div>
  );
}
