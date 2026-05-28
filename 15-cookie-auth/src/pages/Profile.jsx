import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Profile() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h1 className="page-title">Mi Perfil</h1>
      <p className="page-subtitle">Información protegida por cookie</p>

      <div className="card">
        <h2>Datos Personales</h2>
        <div className="info-row"><span className="info-label">Usuario:</span><span className="info-value">{user?.username}</span></div>
        <div className="info-row"><span className="info-label">Nombre:</span><span className="info-value">{user?.name}</span></div>
        <div className="info-row"><span className="info-label">Email:</span><span className="info-value">{user?.email}</span></div>
        <div className="info-row"><span className="info-label">Rol:</span><span className="info-value">{user?.role}</span></div>
      </div>

      <div className="card">
        <h2>Seguridad</h2>
        <p>Autenticación basada en cookies HttpOnly</p>
        <ul style={{ marginTop: '0.5rem', paddingLeft: '1.2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          <li>Cookie configurada por el servidor</li>
          <li>Enviada automáticamente en cada request</li>
          <li>Protegida contra XSS (HttpOnly)</li>
          <li>Protegida contra CSRF (SameSite)</li>
        </ul>
      </div>
    </div>
  );
}
