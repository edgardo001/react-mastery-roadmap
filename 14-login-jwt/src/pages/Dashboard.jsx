import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [showToken, setShowToken] = useState(false);

  const accessToken = localStorage.getItem('access_token');

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Panel protegido con JWT</p>

      <div className="card">
        <h2>Información del Usuario</h2>
        <div className="info-row"><span className="info-label">ID:</span><span className="info-value">{user?.id}</span></div>
        <div className="info-row"><span className="info-label">Nombre:</span><span className="info-value">{user?.name}</span></div>
        <div className="info-row"><span className="info-label">Rol:</span><span className="info-value">{user?.role}</span></div>
        <div className="info-row"><span className="info-label">Email:</span><span className="info-value">{user?.email}</span></div>
      </div>

      <div className="card">
        <h2>Tokens JWT</h2>
        <p className="text-muted" style={{ marginBottom: '0.5rem' }}>
          Tokens almacenados en localStorage
        </p>
        <button className="btn btn-sm" onClick={() => setShowToken(!showToken)}>
          {showToken ? 'Ocultar Token' : 'Mostrar Token'}
        </button>
        {showToken && accessToken && (
          <div className="token-display" style={{ marginTop: '0.5rem' }}>
            {accessToken}
          </div>
        )}
      </div>

      <div className="card">
        <h2>Interceptor Axios</h2>
        <p>El interceptor de Axios adjunta automáticamente el token Bearer en cada petición.</p>
        <p style={{ marginTop: '0.5rem' }} className="text-muted">
          Si el servidor responde 401, intenta refrescar el token automáticamente.
        </p>
      </div>
    </div>
  );
}
