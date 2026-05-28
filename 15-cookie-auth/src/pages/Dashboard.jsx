import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const sessionId = localStorage.getItem('cookie_session');

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Panel protegido por cookie de sesión</p>

      <div className="card">
        <h2>Información del Usuario</h2>
        <div className="info-row"><span className="info-label">ID:</span><span className="info-value">{user?.id}</span></div>
        <div className="info-row"><span className="info-label">Nombre:</span><span className="info-value">{user?.name}</span></div>
        <div className="info-row"><span className="info-label">Rol:</span><span className="info-value">{user?.role}</span></div>
        <div className="info-row"><span className="info-label">Email:</span><span className="info-value">{user?.email}</span></div>
      </div>

      <div className="card">
        <h2>Sesión</h2>
        <div className="info-row">
          <span className="info-label">Session ID:</span>
          <span className="info-value" style={{ fontSize: '0.85rem', fontFamily: 'monospace' }}>
            {sessionId || '—'}
          </span>
        </div>
        <p className="text-muted" style={{ marginTop: '0.5rem', fontSize: '0.85rem' }}>
          En producción, el session ID se almacena en una cookie HttpOnly, Secure, SameSite=Strict.
          El navegador la envía automáticamente con cada petición.
        </p>
      </div>

      <div className="card">
        <h2>Axios Config</h2>
        <p>El cliente Axios usa <code>withCredentials: true</code> para enviar cookies automáticamente.</p>
        <p className="text-muted" style={{ marginTop: '0.3rem', fontSize: '0.85rem' }}>
          No es necesario adjuntar tokens manualmente.
        </p>
      </div>
    </div>
  );
}
