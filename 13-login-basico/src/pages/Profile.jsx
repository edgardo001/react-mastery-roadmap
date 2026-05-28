import useAuth from '../hooks/useAuth';

export default function Profile() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="page-title">Mi Perfil</h1>
      <p className="page-subtitle">Información de tu cuenta</p>

      <div className="card">
        <h2>Datos Personales</h2>
        <div className="info-row"><span className="info-label">Usuario:</span><span className="info-value">{user?.username}</span></div>
        <div className="info-row"><span className="info-label">Nombre:</span><span className="info-value">{user?.name}</span></div>
        <div className="info-row"><span className="info-label">Email:</span><span className="info-value">{user?.email}</span></div>
        <div className="info-row"><span className="info-label">Rol:</span><span className="info-value">{user?.role}</span></div>
      </div>

      <div className="card">
        <h2>Configuración</h2>
        <p>Las opciones de configuración estarán disponibles próximamente.</p>
      </div>
    </div>
  );
}
