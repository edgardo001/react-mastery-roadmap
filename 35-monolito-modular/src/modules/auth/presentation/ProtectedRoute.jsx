import { useAuth } from '../infrastructure/AuthContext';
import { LoginPage } from './LoginPage';

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <LoginPage />;
  return children;
}
