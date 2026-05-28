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
          <h2 style={{ textAlign: 'center' }}>Inicio de Sesión JWT</h2>
          <p className="page-subtitle" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            Autenticación con tokens simulados
          </p>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
