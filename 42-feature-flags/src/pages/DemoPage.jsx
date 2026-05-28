import { useState } from 'react';
import { useFlagStore } from '../stores/flagStore';
import FlagGuard, { useFlag } from '../components/FlagGuard';

const USERS = [
  { id: 'user_1', name: 'Ana García', role: 'user', groups: ['user'] },
  { id: 'user_2', name: 'Carlos López', role: 'admin', groups: ['admin', 'beta'] },
  { id: 'user_3', name: 'María Díaz', role: 'beta', groups: ['beta'] },
  { id: 'user_4', name: 'Pedro Sánchez', role: 'premium', groups: ['premium', 'user'] },
  { id: 'user_5', name: 'Laura Torres', role: 'viewer', groups: ['viewer'] },
];

function DashboardSection() {
  return (
    <div className="demo-section demo-new-dashboard">
      <span className="demo-section-badge">newDashboard</span>
      <h3>🆕 Nuevo Dashboard</h3>
      <p>Panel moderno con gráficos interactivos y widgets personalizables.</p>
      <div className="demo-chart-placeholder">
        <div className="chart-bar" style={{ height: '60%' }} />
        <div className="chart-bar" style={{ height: '90%' }} />
        <div className="chart-bar" style={{ height: '40%' }} />
        <div className="chart-bar" style={{ height: '75%' }} />
        <div className="chart-bar" style={{ height: '55%' }} />
      </div>
    </div>
  );
}

function OldDashboardSection() {
  return (
    <div className="demo-section demo-old-dashboard">
      <span className="demo-section-badge">default</span>
      <h3>📊 Dashboard Clásico</h3>
      <p>Tabla de datos simple con listado de transacciones recientes.</p>
      <table className="demo-table">
        <thead>
          <tr><th>Fecha</th><th>Monto</th><th>Estado</th></tr>
        </thead>
        <tbody>
          <tr><td>2026-05-27</td><td>$150</td><td>Completado</td></tr>
          <tr><td>2026-05-26</td><td>$89</td><td>Pendiente</td></tr>
        </tbody>
      </table>
    </div>
  );
}

function BetaSearchSection({ context }) {
  const betaEnabled = useFlag('betaSearch', context);

  return (
    <div className={`demo-section ${betaEnabled ? 'demo-beta-on' : 'demo-beta-off'}`}>
      <span className="demo-section-badge">betaSearch ({betaEnabled ? '✓ activa' : '✗ inactiva'})</span>
      <h3>🔍 Búsqueda {betaEnabled ? 'Beta' : 'Estable'}</h3>
      {betaEnabled ? (
        <div className="beta-search-ui">
          <div className="search-bar search-bar-beta">
            <input type="text" placeholder="Búsqueda con autocompletado y filtros..." readOnly />
            <span className="search-badge">BETA</span>
          </div>
          <p className="demo-hint">Motor de búsqueda experimental con sugerencias predictivas.</p>
        </div>
      ) : (
        <div className="stable-search-ui">
          <div className="search-bar">
            <input type="text" placeholder="Búsqueda simple..." readOnly />
          </div>
          <p className="demo-hint">Búsqueda estándar sin funcionalidades experimentales.</p>
        </div>
      )}
    </div>
  );
}

function PremiumSection({ context }) {
  return (
    <FlagGuard flag="premiumFeature" context={context} fallback={
      <div className="demo-section demo-premium-off">
        <span className="demo-section-badge">premiumFeature ✗</span>
        <h3>💎 Funcionalidad Premium</h3>
        <div className="premium-locked">
          <p>Actualiza a una cuenta con permisos de administrador o beta para acceder.</p>
          <div className="premium-lock-icon">🔒</div>
        </div>
      </div>
    }>
      <div className="demo-section demo-premium-on">
        <span className="demo-section-badge">premiumFeature ✓</span>
        <h3>💎 Funcionalidad Premium</h3>
        <div className="premium-content">
          <p>Exportación avanzada a PDF, reportes personalizados y dashboard ejecutivo.</p>
          <div className="premium-actions">
            <button className="btn btn-primary" disabled>Exportar PDF</button>
            <button className="btn btn-secondary" disabled>Generar Reporte</button>
          </div>
        </div>
      </div>
    </FlagGuard>
  );
}

export default function DemoPage() {
  const flags = useFlagStore((s) => s.flags);
  const [selectedUser, setSelectedUser] = useState(USERS[0]);

  const context = {
    userId: selectedUser.id,
    groups: selectedUser.groups,
  };

  const darkModeEnabled = useFlag('darkMode', context);

  return (
    <div className={`page demo-page ${darkModeEnabled ? 'dark-mode' : ''}`}>
      <h1>Demo de Feature Flags</h1>
      <p className="page-subtitle">
        Visualiza cómo los feature flags afectan la experiencia del usuario
      </p>

      <div className="card user-selector">
        <h3>Simular usuario</h3>
        <p>Cambia de usuario para ver cómo las flags de targeting y porcentaje afectan cada sección.</p>
        <div className="user-list">
          {USERS.map((u) => (
            <button
              key={u.id}
              className={`user-chip ${selectedUser.id === u.id ? 'user-chip-active' : ''}`}
              onClick={() => setSelectedUser(u)}
            >
              <span className="user-name">{u.name}</span>
              <span className="user-role">{u.role}</span>
            </button>
          ))}
        </div>
        <div className="context-info">
          <code>userId: {selectedUser.id}</code>
          <code>groups: [{selectedUser.groups.join(', ')}]</code>
          <code>hash: {selectedUser.id.split('').reduce((h, c) => ((h << 5) - h) + c.charCodeAt(0), 0) % 100}</code>
        </div>
      </div>

      <div className="card">
        <h3>Estado actual de flags</h3>
        <div className="flag-status-list">
          {Object.entries(flags).map(([key, flag]) => {
            const active = useFlagStore((s) => s.isEnabled(key, context));
            return (
              <div key={key} className={`flag-status-item ${active ? 'active' : 'inactive'}`}>
                <span className="flag-status-indicator" />
                <div className="flag-status-info">
                  <strong>{flag.name}</strong>
                  <code>{key}</code>
                </div>
                <span className={`flag-status-badge ${active ? 'badge-on' : 'badge-off'}`}>
                  {active ? 'ACTIVA' : 'INACTIVA'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3>Secciones condicionadas por flags</h3>
        <div className="demo-sections">
          <FlagGuard flag="newDashboard" context={context} fallback={<OldDashboardSection />}>
            <DashboardSection />
          </FlagGuard>

          <BetaSearchSection context={context} />

          <PremiumSection context={context} />

          <div className="demo-section demo-dark-mode">
            <span className="demo-section-badge">darkMode ({darkModeEnabled ? '✓ activo' : '✗ inactivo'})</span>
            <h3>🎨 Modo Oscuro</h3>
            <p>El modo oscuro se aplica a toda la página de demo.</p>
            <div className="dark-mode-demo-box">
              {darkModeEnabled ? '🌙 Tema oscuro activo' : '☀️ Tema claro activo'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
