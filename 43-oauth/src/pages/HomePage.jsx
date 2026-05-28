import { Link } from 'react-router-dom';
import { useAuth0 } from '@auth0/auth0-react';

export default function HomePage() {
  const { loginWithRedirect, isAuthenticated } = useAuth0();

  return (
    <div className="home-page">
      <section className="hero">
        <h1>Aprende OAuth 2.0 con React</h1>
        <p className="hero-subtitle">
          Implementación práctica de autenticación con Auth0,
          proveedores sociales y rutas protegidas
        </p>
        {!isAuthenticated ? (
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => loginWithRedirect()}>
              Comenzar
            </button>
            <Link to="/login" className="btn btn-outline btn-lg">
              Ver Proveedores
            </Link>
          </div>
        ) : (
          <div className="hero-actions">
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Ir al Dashboard
            </Link>
          </div>
        )}
      </section>

      <section className="cards-grid">
        <div className="card">
          <div className="card-icon">🔐</div>
          <h3>Authorization Code</h3>
          <p>
            El flujo más seguro para aplicaciones web. La app redirige al usuario al
            proveedor de identidad, quien retorna un código que se canjea por tokens.
          </p>
        </div>

        <div className="card">
          <div className="card-icon">🔑</div>
          <h3>PKCE</h3>
          <p>
            Proof Key for Code Exchange. Extensión obligatoria para SPAs que evita
            ataques de interceptación mediante un code verifier y challenge.
          </p>
        </div>

        <div className="card">
          <div className="card-icon">🌐</div>
          <h3>Social Login</h3>
          <p>
            Google, GitHub, Microsoft y Facebook. Delegar autenticación a
            proveedores externos mejora seguridad y experiencia de usuario.
          </p>
        </div>

        <div className="card">
          <div className="card-icon">🛡️</div>
          <h3>Tokens JWT</h3>
          <p>
            Access Token (autorización), Refresh Token (renovación) e ID Token
            (identidad). Cada uno con propósito específico y ciclo de vida definido.
          </p>
        </div>
      </section>

      <section className="info-section">
        <h2>¿Qué aprenderás?</h2>
        <ul className="info-list">
          <li>Configurar Auth0 para una Single Page Application</li>
          <li>Implementar login con Google, GitHub, Microsoft y email/password</li>
          <li>Proteger rutas con guards basados en autenticación y roles</li>
          <li>Gestionar access tokens y refresh tokens</li>
          <li>Simular llamadas a APIs autenticadas</li>
          <li>Implementar roles y permisos desde claims del JWT</li>
          <li>Diferencias entre flujos OAuth: code, implícito, PKCE</li>
        </ul>
      </section>
    </div>
  );
}
