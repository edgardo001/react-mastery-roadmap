import { useAuth0 } from '@auth0/auth0-react';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading, logout, getIdTokenClaims } = useAuth0();
  const navigate = useNavigate();

  if (isLoading) return <div className="loading">Cargando...</div>;
  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  const idTokenClaims = getIdTokenClaims();

  return (
    <div className="profile-page">
      <h1>Mi Perfil</h1>

      <div className="profile-header">
        <img src={user?.picture} alt={user?.name} className="profile-picture" />
        <div className="profile-info">
          <h2>{user?.name}</h2>
          <p className="profile-email">{user?.email}</p>
          <p className="profile-meta">
            Verificado: {user?.email_verified ? '✅ Sí' : '❌ No'}
          </p>
          <p className="profile-meta">
            Registrado: {user?.created_at ? new Date(user.created_at).toLocaleDateString('es-ES') : 'N/A'}
          </p>
          <p className="profile-meta">
            Última actualización: {user?.updated_at ? new Date(user.updated_at).toLocaleDateString('es-ES') : 'N/A'}
          </p>
        </div>
      </div>

      <section className="profile-section">
        <h3>ID Token Claims</h3>
        <div className="claims-grid">
          {idTokenClaims ? (
            Object.entries(idTokenClaims).map(([key, value]) => (
              <div key={key} className="claim-item">
                <span className="claim-key">{key}</span>
                <span className="claim-value">
                  {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                </span>
              </div>
            ))
          ) : (
            <p>No hay claims disponibles</p>
          )}
        </div>
      </section>

      <section className="profile-section">
        <h3>Raw User Object</h3>
        <pre className="json-block">
          {JSON.stringify(user, null, 2)}
        </pre>
      </section>

      <button
        className="btn btn-danger"
        onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
      >
        Cerrar Sesión
      </button>
    </div>
  );
}
