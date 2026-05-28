import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../components/layouts/MainLayout';
import AuthLayout from '../components/layouts/AuthLayout';
import LoginForm from '../features/auth/components/LoginForm';
import ProtectedRoute from '../features/auth/components/ProtectedRoute';
import UserTable from '../features/users/components/UserTable';
import UserForm from '../features/users/components/UserForm';

export const router = createBrowserRouter([
  {
    path: '/auth',
    element: <AuthLayout />,
    children: [
      { index: true, element: <LoginForm /> },
    ],
  },
  {
    path: '/',
    element: <ProtectedRoute><MainLayout /></ProtectedRoute>,
    children: [
      { index: true, element: (
        <div className="page-content">
          <div className="page-header">
            <h1>Dashboard</h1>
            <p>Bienvenido al panel de administración. Selecciona una sección.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem' }}>👥</div>
              <h2>Usuarios</h2>
              <p>Gestión completa de usuarios del sistema</p>
              <a href="/users" className="btn btn-primary" style={{ marginTop: '0.75rem' }}>Ir a Usuarios</a>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem' }}>🔒</div>
              <h2>Auth</h2>
              <p>Autenticación y control de acceso</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem' }}>📊</div>
              <h2>Reportes</h2>
              <p>Estadísticas y reportes del sistema</p>
            </div>
          </div>
        </div>
      )},
      { path: 'users', element: <UserTable /> },
      { path: 'users/new', element: <UserForm /> },
      { path: 'users/edit/:id', element: <UserForm /> },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
