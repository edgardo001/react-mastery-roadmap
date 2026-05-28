import { useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const { user, isAuthenticated, isLoading, getAccessTokenSilently } = useAuth0();
  const navigate = useNavigate();
  const [apiResult, setApiResult] = useState(null);
  const [tokenInfo, setTokenInfo] = useState(null);
  const [tokenLoading, setTokenLoading] = useState(false);
  const [apiLoading, setApiLoading] = useState(false);

  if (isLoading) return <div className="loading">Cargando...</div>;
  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const roles = user?.['https://app/roles'] || [];
  const permissions = user?.['https://app/permissions'] || [];

  const handleGetToken = async () => {
    setTokenLoading(true);
    try {
      const token = await getAccessTokenSilently();
      const payload = JSON.parse(atob(token.split('.')[1]));
      setTokenInfo({
        token: `${token.substring(0, 80)}...`,
        payload,
        expiresAt: new Date(payload.exp * 1000).toLocaleString('es-ES'),
      });
    } catch (err) {
      setTokenInfo({ error: err.message });
    } finally {
      setTokenLoading(false);
    }
  };

  const handleSimulateApiCall = async () => {
    setApiLoading(true);
    try {
      const token = await getAccessTokenSilently();
      setApiResult({
        success: true,
        message: 'Llamada a API simulada exitosamente',
        endpoint: 'GET /api/protected-resource',
        authorizationHeader: `Bearer ${token.substring(0, 50)}...`,
        timestamp: new Date().toISOString(),
      });
    } catch (err) {
      setApiResult({ success: false, error: err.message });
    } finally {
      setApiLoading(false);
    }
  };

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      <p className="welcome-message">
        Bienvenido, <strong>{user?.name}</strong>
      </p>

      <div className="dashboard-grid">
        <section className="dashboard-card">
          <h3>Información del Usuario</h3>
          <div className="info-row">
            <span>Nombre:</span>
            <span>{user?.name}</span>
          </div>
          <div className="info-row">
            <span>Email:</span>
            <span>{user?.email}</span>
          </div>
          <div className="info-row">
            <span>Proveedor:</span>
            <span>{user?.sub?.split('|')[0] || 'N/A'}</span>
          </div>
          <div className="info-row">
            <span>ID:</span>
            <span className="mono">{user?.sub}</span>
          </div>
        </section>

        <section className="dashboard-card">
          <h3>Roles y Permisos</h3>
          <div className="info-row">
            <span>Roles:</span>
            <span>
              {roles.length > 0
                ? roles.map((r) => <span key={r} className="badge badge-primary">{r}</span>)
                : <span className="badge">Sin roles</span>}
            </span>
          </div>
          <div className="info-row">
            <span>Permisos:</span>
            <span>
              {permissions.length > 0
                ? permissions.map((p) => <span key={p} className="badge badge-secondary">{p}</span>)
                : <span className="badge">Sin permisos</span>}
            </span>
          </div>
          {roles.includes('admin') && (
            <div className="admin-banner">
              🛡️ Tienes acceso de administrador
            </div>
          )}
        </section>
      </div>

      <section className="dashboard-card token-section">
        <h3>Access Token</h3>
        <p className="section-desc">
          Obtén el access token actual para inspeccionar sus claims
        </p>
        <button
          className="btn btn-primary"
          onClick={handleGetToken}
          disabled={tokenLoading}
        >
          {tokenLoading ? 'Obteniendo...' : 'Obtener Access Token'}
        </button>
        {tokenInfo && (
          <div className="token-result">
            {tokenInfo.error ? (
              <p className="error-text">Error: {tokenInfo.error}</p>
            ) : (
              <>
                <div className="info-row">
                  <span>Token (truncado):</span>
                  <span className="mono small">{tokenInfo.token}</span>
                </div>
                <div className="info-row">
                  <span>Expira:</span>
                  <span>{tokenInfo.expiresAt}</span>
                </div>
                <div className="info-row">
                  <span>Claims:</span>
                </div>
                <pre className="json-block compact">
                  {JSON.stringify(tokenInfo.payload, null, 2)}
                </pre>
              </>
            )}
          </div>
        )}
      </section>

      <section className="dashboard-card api-section">
        <h3>Simulación de Llamada API</h3>
        <p className="section-desc">
          Simula una llamada a una API protegida usando el access token en el
          header Authorization
        </p>
        <button
          className="btn btn-primary"
          onClick={handleSimulateApiCall}
          disabled={apiLoading}
        >
          {apiLoading ? 'Llamando...' : 'Simular Llamada API'}
        </button>
        {apiResult && (
          <div className="api-result">
            {apiResult.success ? (
              <>
                <div className="success-banner">✅ {apiResult.message}</div>
                <div className="info-row">
                  <span>Endpoint:</span>
                  <span className="mono">{apiResult.endpoint}</span>
                </div>
                <div className="info-row">
                  <span>Authorization:</span>
                  <span className="mono small">{apiResult.authorizationHeader}</span>
                </div>
                <div className="info-row">
                  <span>Timestamp:</span>
                  <span>{new Date(apiResult.timestamp).toLocaleString('es-ES')}</span>
                </div>
              </>
            ) : (
              <p className="error-text">Error: {apiResult.error}</p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
