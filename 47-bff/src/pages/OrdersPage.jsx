import { useState, useEffect } from 'react';
import bffClient from '../lib/bffClient';

const STATUSES = ['todas', 'pendiente', 'enviado', 'entregado', 'cancelado'];

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('todas');

  useEffect(() => {
    setLoading(true);
    setError(null);
    bffClient
      .get('/orders')
      .then(setOrders)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    filter === 'todas'
      ? orders
      : orders.filter((o) => o.status === filter);

  if (error) {
    return (
      <div className="page">
        <h1>Órdenes</h1>
        <div className="error-box">{error.message}</div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Órdenes</h1>
      <p className="subtitle">
        Órdenes con nombres de productos enriquecidos por el BFF
      </p>

      <div className="filter-bar">
        {STATUSES.map((s) => (
          <button
            key={s}
            className={`filter-btn ${filter === s ? 'active' : ''}`}
            onClick={() => setFilter(s)}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="skeleton-grid">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton-card" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="empty-state">No hay órdenes con ese filtro.</p>
      ) : (
        <table className="data-table orders-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Usuario</th>
              <th>Cantidad</th>
              <th>Total</th>
              <th>Estado</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id}>
                <td>#{o.id}</td>
                <td>{o.product}</td>
                <td>{o.userName}</td>
                <td>{o.quantity}</td>
                <td>${o.total.toLocaleString()}</td>
                <td>
                  <span className={`status status-${o.status}`}>{o.status}</span>
                </td>
                <td>{o.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
