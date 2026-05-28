import { Navigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import useAuth from '../hooks/useAuth';

export default function Login() {
  const { user } = useAuth();

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="login-page">
      <div className="login-form">
        <div className="card">
          <h2 style={{ textAlign: 'center' }}>Iniciar Sesión</h2>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
