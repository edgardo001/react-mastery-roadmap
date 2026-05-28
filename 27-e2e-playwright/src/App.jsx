import { useState } from 'react';

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) {
      setError('Email inválido');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    onLogin(email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Iniciar Sesión</h1>
      {error && <p className="error">{error}</p>}
      <label>Email</label>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
      <label>Contraseña</label>
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit" disabled={loading}>
        {loading ? 'Ingresando...' : 'Entrar'}
      </button>
    </form>
  );
};

const DashboardPage = ({ email, onLogout }) => (
  <div className="dashboard">
    <h1>Bienvenido, {email}</h1>
    <p>Has iniciado sesión correctamente.</p>
    <button onClick={onLogout}>Cerrar sesión</button>
  </div>
);

const App = () => {
  const [user, setUser] = useState(null);
  return user
    ? <DashboardPage email={user} onLogout={() => setUser(null)} />
    : <LoginPage onLogin={setUser} />;
};

export default App;
