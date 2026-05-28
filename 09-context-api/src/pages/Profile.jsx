import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Profile() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
      <h1 className="page-title">Perfil</h1>
      <p className="page-subtitle">Configuración de tu cuenta</p>

      <div className="card">
        <h2>Datos del Usuario</h2>
        <div className="info-row"><span className="info-label">Usuario:</span><span className="info-value">{user?.username}</span></div>
        <div className="info-row"><span className="info-label">Nombre:</span><span className="info-value">{user?.name}</span></div>
        <div className="info-row"><span className="info-label">Rol:</span><span className="info-value">{user?.role}</span></div>
        <div className="info-row"><span className="info-label">Email:</span><span className="info-value">{user?.email}</span></div>
      </div>

      <div className="card">
        <h2>Preferencias</h2>
        <div className="info-row">
          <span className="info-label">Tema:</span>
          <span className="info-value">{theme === 'dark' ? 'Oscuro' : 'Claro'}</span>
          <button className="btn btn-sm" onClick={toggleTheme} style={{ marginLeft: '1rem' }}>
            Cambiar a {theme === 'dark' ? 'Claro' : 'Oscuro'}
          </button>
        </div>
      </div>
    </div>
  );
}
