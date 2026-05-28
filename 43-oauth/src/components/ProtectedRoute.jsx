import { useAuth0 } from '@auth0/auth0-react';
import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, isLoading, user } = useAuth0();

  if (isLoading) {
    return <div className="loading">Cargando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole) {
    const roles = user?.['https://app/roles'] || [];
    if (!roles.includes(requiredRole)) {
      return (
        <div className="error-card">
          <h2>Acceso Denegado</h2>
          <p>Necesitas el rol <strong>{requiredRole}</strong> para acceder a esta página.</p>
          <p>Tus roles: {roles.length > 0 ? roles.join(', ') : 'ninguno'}</p>
        </div>
      );
    }
  }

  return children;
}
