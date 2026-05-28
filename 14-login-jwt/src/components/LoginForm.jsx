import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [tokens, setTokens] = useState(null);
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await login(username, password);
      setTokens({ access: result.access_token, refresh: result.refresh_token });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error-msg">{error}</div>}
      {tokens && (
        <div className="success-msg" style={{
          background: 'rgba(46,204,113,0.15)', color: 'var(--success)',
          padding: '0.6rem', borderRadius: 6, marginBottom: '1rem', fontSize: '0.85rem', textAlign: 'center'
        }}>
          ✓ Login exitoso — redirigiendo...
        </div>
      )}
      <input
        placeholder="Usuario"
        value={username}
        onChange={e => setUsername(e.target.value)}
        required
        autoComplete="username"
      />
      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={e => setPassword(e.target.value)}
        required
        autoComplete="current-password"
      />
      <button className="btn" type="submit" disabled={submitting}>
        {submitting ? 'Autenticando...' : 'Iniciar Sesión'}
      </button>

      {tokens && (
        <div style={{ marginTop: '1rem' }}>
          <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.3rem' }}>Access Token (simulado):</p>
          <div className="token-display">{tokens.access}</div>
          <p className="text-muted" style={{ fontSize: '0.8rem', margin: '0.5rem 0 0.3rem' }}>Refresh Token (simulado):</p>
          <div className="token-display">{tokens.refresh}</div>
        </div>
      )}

      <div className="form-footer" style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem' }}>
        <span className="text-muted">Demo: admin / admin123</span>
      </div>
    </form>
  );
}
