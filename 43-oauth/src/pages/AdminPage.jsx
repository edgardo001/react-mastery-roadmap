import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';

export default function AdminPage() {
  const { user, isAuthenticated, isLoading } = useAuth0();
  const navigate = useNavigate();

  if (isLoading) return <div className="loading">Cargando...</div>;
  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const roles = user?.['https://app/roles'] || [];
  const isAdmin = roles.includes('admin');

  if (!isAdmin) {
    return (
      <div className="admin-page">
        <div className="error-card">
          <h2>🔒 Acceso Restringido</h2>
          <p>
            Esta página es exclusiva para usuarios con rol de <strong>administrador</strong>.
          </p>
          <p>Tus roles actuales: {roles.length > 0 ? roles.join(', ') : 'ninguno'}</p>
          <p className="hint">
            Sugerencia: Configura una regla en Auth0 que asigne el rol 'admin' a
            usuarios con un email específico (ej: admin@example.com).
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <h1>Panel de Administración</h1>
      <div className="admin-banner-large">
        🛡️ Bienvenido Administrador
      </div>

      <div className="admin-grid">
        <section className="dashboard-card">
          <h3>Usuarios</h3>
          <p className="stat-number">—</p>
          <p className="stat-label">Usuarios activos (conecta con Auth0 API)</p>
        </section>

        <section className="dashboard-card">
          <h3>Roles y Permisos</h3>
          <div className="info-row">
            <span>Roles asignados:</span>
            <span>
              {roles.map((r) => (
                <span key={r} className="badge badge-primary">{r}</span>
              ))}
            </span>
          </div>
          <div className="info-row">
            <span>Email:</span>
            <span>{user?.email}</span>
          </div>
          <div className="info-row">
            <span>Provider:</span>
            <span>{user?.sub?.split('|')[0]}</span>
          </div>
        </section>

        <section className="dashboard-card">
          <h3>Acciones de Admin</h3>
          <button className="btn btn-outline" disabled>
            Gestionar Usuarios
          </button>
          <button className="btn btn-outline" disabled>
            Ver Logs
          </button>
          <button className="btn btn-outline" disabled>
            Configuración
          </button>
          <p className="hint">
            Estas acciones requieren integración con Auth0 Management API.
          </p>
        </section>

        <section className="dashboard-card">
          <h3>Claims del Token</h3>
          <pre className="json-block compact">
            {JSON.stringify(
              {
                sub: user?.sub,
                email: user?.email,
                roles,
                email_verified: user?.email_verified,
                updated_at: user?.updated_at,
              },
              null,
              2
            )}
          </pre>
        </section>
      </div>
    </div>
  );
}
