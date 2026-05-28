import { useState, useEffect } from 'react';

const services = [
  { name: 'API', status: 'up', uptime: '99.97%', lastCheck: 'hace 12s' },
  { name: 'Base de Datos', status: 'up', uptime: '99.99%', lastCheck: 'hace 8s' },
  { name: 'Cache (Redis)', status: 'up', uptime: '99.95%', lastCheck: 'hace 15s' },
  { name: 'Queue (RabbitMQ)', status: 'degraded', uptime: '98.50%', lastCheck: 'hace 30s' },
];

const env = import.meta.env.VITE_ENV || 'development';
const envColors = {
  development: '#22c55e',
  staging: '#f59e0b',
  production: '#ef4444',
};

function ServiceCard({ service }) {
  const statusLabels = { up: 'Operativo', down: 'Caído', degraded: 'Degradado' };
  return (
    <div className="card">
      <div className="status-indicator">
        <div className={`status-dot ${service.status}`} />
        <div style={{ flex: 1 }}>
          <strong style={{ color: '#e2e8f0' }}>{service.name}</strong>
          <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
            {statusLabels[service.status]}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ color: '#94a3b8', fontWeight: 600 }}>{service.uptime}</div>
          <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{service.lastCheck}</div>
        </div>
      </div>
    </div>
  );
}

export default function HealthPage() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1>Health Dashboard</h1>
        <p>Estado de servicios y monitoreo en tiempo real</p>
      </div>

      <div className="grid-3">
        <div className="card metric-card">
          <div className="metric-value" style={{ color: '#22c55e' }}>99.85%</div>
          <div className="metric-label">Uptime Global</div>
        </div>
        <div className="card metric-card">
          <div className="metric-value">v1.2.3</div>
          <div className="metric-label">Versión</div>
        </div>
        <div className="card metric-card">
          <div
            className="metric-value"
            style={{ fontSize: '1rem', color: envColors[env] || '#6b7280' }}
          >
            {env.toUpperCase()}
          </div>
          <div className="metric-label">Entorno</div>
        </div>
      </div>

      <h2 style={{ color: '#f1f5f9', marginBottom: '1rem' }}>Servicios</h2>
      {services.map((s) => (
        <ServiceCard key={s.name} service={s} />
      ))}

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <div className="grid-2">
          <div>
            <h3>Último Deployment</h3>
            <p><strong>Fecha:</strong> {time.toLocaleDateString('es-ES')}</p>
            <p><strong>Hora:</strong> {time.toLocaleTimeString('es-ES')}</p>
            <p><strong>Commit:</strong> 8a3f2b1</p>
            <p><strong>Autor:</strong> team@example.com</p>
          </div>
          <div>
            <h3>Alertas Activas</h3>
            <ul>
              <li>Queue latency elevada (250ms promedio)</li>
              <li>Ninguna alerta crítica</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
