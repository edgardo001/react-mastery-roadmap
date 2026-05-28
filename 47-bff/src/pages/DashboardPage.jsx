import { useState, useEffect } from 'react';
import bffClient from '../lib/bffClient';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    bffClient
      .get('/dashboard')
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  if (error) {
    return (
      <div className="page">
        <h1>Dashboard</h1>
        <div className="error-box">{error.message}</div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Dashboard Agregado</h1>
      <p className="subtitle">
        Datos agregados por el BFF desde 3 microservicios internos
      </p>

      {loading ? (
        <div className="skeleton-grid">
          <div className="skeleton-card" />
          <div className="skeleton-card" />
          <div className="skeleton-card" />
          <div className="skeleton-card" />
        </div>
      ) : (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-number">{data.totalUsers}</span>
              <span className="stat-label">Usuarios</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{data.totalOrders}</span>
              <span className="stat-label">Órdenes</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{data.totalProducts}</span>
              <span className="stat-label">Productos</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{data.totalRevenue.toLocaleString()}</span>
              <span className="stat-label">Ingresos</span>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="card">
              <h3>Órdenes Recientes</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Usuario</th>
                    <th>Estado</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentOrders.map((o) => (
                    <tr key={o.id}>
                      <td>#{o.id}</td>
                      <td>{o.product}</td>
                      <td>{o.userName}</td>
                      <td>
                        <span className={`status status-${o.status}`}>{o.status}</span>
                      </td>
                      <td>{o.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="card">
              <h3>Productos Más Vendidos</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Producto</th>
                    <th>Cantidad</th>
                    <th>Ingreso</th>
                  </tr>
                </thead>
                <tbody>
                  {data.topProducts.map((p, i) => (
                    <tr key={p.productId}>
                      <td>{i + 1}</td>
                      <td>{p.name}</td>
                      <td>{p.sold}</td>
                      <td>${p.revenue.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
