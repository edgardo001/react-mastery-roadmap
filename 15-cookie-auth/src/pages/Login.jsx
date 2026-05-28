import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import LoginForm from '../components/LoginForm';

export default function Login() {
  const { user } = useContext(AuthContext);

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="login-page">
      <div className="login-form">
        <div className="card">
          <h2 style={{ textAlign: 'center' }}>Autenticación por Cookie</h2>
          <p className="page-subtitle" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            La cookie se establece automáticamente al iniciar sesión
          </p>
          <LoginForm />
          <div style={{ marginTop: '1rem', fontSize: '0.8rem' }} className="text-muted">
            <p>⚡ Modo simulación (sin servidor real)</p>
            <p style={{ marginTop: '0.3rem' }}>El login simula el seteo de una cookie HttpOnly</p>
          </div>
        </div>
      </div>
    </div>
  );
}
