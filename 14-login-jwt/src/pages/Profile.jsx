import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Profile() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h1 className="page-title">Mi Perfil</h1>
      <p className="page-subtitle">Información protegida con JWT</p>

      <div className="card">
        <h2>Datos Personales</h2>
        <div className="info-row"><span className="info-label">Usuario:</span><span className="info-value">{user?.username}</span></div>
        <div className="info-row"><span className="info-label">Nombre:</span><span className="info-value">{user?.name}</span></div>
        <div className="info-row"><span className="info-label">Email:</span><span className="info-value">{user?.email}</span></div>
        <div className="info-row"><span className="info-label">Rol:</span><span className="info-value">{user?.role}</span></div>
      </div>

      <div className="card">
        <h2>Seguridad</h2>
        <p>Refresh token almacenado: {localStorage.getItem('refresh_token') ? '✓' : '✗'}</p>
        <p style={{ marginTop: '0.3rem' }}>Access token: {localStorage.getItem('access_token') ? '✓' : '✗'}</p>
      </div>
    </div>
  );
}
