import { useState, useEffect } from 'react';

const fakeLoad = () => new Promise(r => setTimeout(() => r([
  { label: 'Usuarios Activos', value: 142, color: '#60a5fa' },
  { label: 'Productos', value: 89, color: '#4ade80' },
  { label: 'Órdenes Hoy', value: 23, color: '#fbbf24' },
  { label: 'Ingresos', value: '$12,430', color: '#c084fc' },
]), 600));

export function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fakeLoad().then(data => { setStats(data); setLoading(false); });
  }, []);

  if (loading) return <div className="loading">Cargando Dashboard...</div>;

  return (
    <div className="mf-border">
      <span className="mf-label">Microfrontend: Dashboard</span>
      <h2>Dashboard</h2>
      <div className="grid">
        {stats.map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>{s.label}</p>
            <p style={{ color: s.color, fontSize: '1.75rem', fontWeight: 700 }}>{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
