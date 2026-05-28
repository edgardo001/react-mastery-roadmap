import { useState } from 'react';

export default function Home() {
  const [health, setHealth] = useState(null);
  const [users, setUsers] = useState(null);
  const [login, setLogin] = useState(null);
  const [loading, setLoading] = useState(null);

  async function checkHealth() {
    setLoading('health');
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      setHealth(data);
    } catch (e) {
      setHealth({ error: e.message });
    } finally {
      setLoading(null);
    }
  }

  async function fetchUsers() {
    setLoading('users');
    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      setUsers(data);
    } catch (e) {
      setUsers({ error: e.message });
    } finally {
      setLoading(null);
    }
  }

  async function testLogin() {
    setLoading('login');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@example.com', password: '123456' }),
      });
      const data = await res.json();
      setLogin(data);
    } catch (e) {
      setLogin({ error: e.message });
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="container">
      <h1>Servir con Express</h1>
      <p className="subtitle">Frontend con Vite + Backend con Express — Demostración de API</p>

      <div className="card">
        <h2>Endpoints Disponibles</h2>
        <p>Prueba los endpoints del servidor Express ubicado en <code>/server</code></p>
        <div className="btn-group">
          <button className="btn btn-primary" onClick={checkHealth} disabled={loading === 'health'}>
            {loading === 'health' ? 'Consultando...' : 'GET /api/health'}
          </button>
          <button className="btn btn-secondary" onClick={fetchUsers} disabled={loading === 'users'}>
            {loading === 'users' ? 'Consultando...' : 'GET /api/users'}
          </button>
          <button className="btn btn-success" onClick={testLogin} disabled={loading === 'login'}>
            {loading === 'login' ? 'Enviando...' : 'POST /api/auth/login'}
          </button>
        </div>
      </div>

      {health && (
        <div className="card">
          <h2><span className={`status-dot ${health.error ? 'error' : 'ok'}`} />/api/health</h2>
          <pre>{JSON.stringify(health, null, 2)}</pre>
        </div>
      )}
      {users && (
        <div className="card">
          <h2><span className={`status-dot ${users.error ? 'error' : 'ok'}`} />/api/users</h2>
          <pre>{JSON.stringify(users, null, 2)}</pre>
        </div>
      )}
      {login && (
        <div className="card">
          <h2><span className={`status-dot ${login.error ? 'error' : 'ok'}`} />POST /api/auth/login</h2>
          <pre>{JSON.stringify(login, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}
