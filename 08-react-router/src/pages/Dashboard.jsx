const Dashboard = () => {
  return (
    <div className="page">
      <h2>Dashboard</h2>
      <p>Resumen de métricas y actividad reciente.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-value">1,234</span>
          <span className="stat-label">Usuarios</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">$12,540</span>
          <span className="stat-label">Ingresos</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">89</span>
          <span className="stat-label">Pedidos</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">4.8</span>
          <span className="stat-label">Rating</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
