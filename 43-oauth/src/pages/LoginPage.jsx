import { useAuth0 } from '@auth0/auth0-react';
import { Navigate } from 'react-router-dom';

const providers = [
  {
    id: 'google-oauth2',
    name: 'Google',
    color: '#4285F4',
    icon: 'G',
  },
  {
    id: 'github',
    name: 'GitHub',
    color: '#333',
    icon: 'GH',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    color: '#00A4EF',
    icon: 'MS',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    color: '#1877F2',
    icon: 'FB',
  },
];

export default function LoginPage() {
  const { loginWithRedirect, loginWithPopup, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) {
    return <div className="loading">Cargando...</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSocialLogin = (connection) => {
    loginWithRedirect({
      authorizationParams: { connection },
    });
  };

  const handlePopupLogin = () => {
    loginWithPopup();
  };

  const handleEmailLogin = () => {
    loginWithRedirect({
      authorizationParams: {
        connection: 'Username-Password-Authentication',
      },
    });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Iniciar Sesión</h1>
        <p className="login-subtitle">
          Elige tu proveedor de autenticación
        </p>

        <div className="providers-list">
          {providers.map((provider) => (
            <button
              key={provider.id}
              className="provider-btn"
              style={{ borderColor: provider.color }}
              onClick={() => handleSocialLogin(provider.id)}
            >
              <span className="provider-icon" style={{ backgroundColor: provider.color }}>
                {provider.icon}
              </span>
              <span className="provider-name">
                Continuar con {provider.name}
              </span>
            </button>
          ))}
        </div>

        <div className="login-divider">
          <span>o</span>
        </div>

        <button className="provider-btn" onClick={handleEmailLogin}>
          <span className="provider-icon" style={{ backgroundColor: '#6B7280' }}>
            ✉
          </span>
          <span className="provider-name">
            Continuar con Email / Contraseña
          </span>
        </button>

        <div className="login-divider">
          <span>o</span>
        </div>

        <button className="btn btn-outline btn-popup" onClick={handlePopupLogin}>
          Login con Popup (demo)
        </button>

        <p className="login-note">
          Al iniciar sesión, aceptas nuestros términos y condiciones.
          No almacenamos tus credenciales en ningún momento.
        </p>
      </div>
    </div>
  );
}
