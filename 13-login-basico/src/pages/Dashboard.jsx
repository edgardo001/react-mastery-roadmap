import useAuth from '../hooks/useAuth';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Bienvenido, {user?.name}</p>

      <div className="card">
        <h2>Resumen de la Cuenta</h2>
        <div className="info-row"><span className="info-label">Nombre:</span><span className="info-value">{user?.name}</span></div>
        <div className="info-row"><span className="info-label">Rol:</span><span className="info-value">{user?.role}</span></div>
        <div className="info-row"><span className="info-label">Email:</span><span className="info-value">{user?.email}</span></div>
      </div>

      <div className="card">
        <h2>Actividad Reciente</h2>
        <p>Último acceso: {new Date().toLocaleDateString('es-ES', { dateStyle: 'long' })}</p>
        <p style={{ marginTop: '0.5rem' }}>No hay actividad reciente para mostrar.</p>
      </div>
    </div>
  );
}
