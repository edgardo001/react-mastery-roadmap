import { useState } from 'react';
import { useUsers } from '../hooks/useUsers';

export function UserPage() {
  const { users, loading, error, createUser } = useUsers();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    try {
      await createUser({ name, email });
      setName('');
      setEmail('');
      setSuccess('Usuario creado correctamente. Email de bienvenida enviado.');
    } catch {
    }
  };

  return (
    <div>
      <h1>Arquitectura Hexagonal</h1>
      <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
        Domain / Application / Infrastructure / Presentation — completamente separadas.
      </p>

      <div className="card">
        <h2>Crear Usuario</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre</label>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Juan Pérez" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="juan@email.com" />
          </div>
          <button type="submit">Crear Usuario</button>
          {success && <p className="success">{success}</p>}
          {error && <p className="error">{error}</p>}
        </form>
      </div>

      <div className="card">
        <h2>Usuarios ({users.length})</h2>
        {loading && <p style={{ color: '#64748b' }}>Cargando...</p>}
        {users.length === 0 && !loading && (
          <p style={{ color: '#64748b' }}>No hay usuarios registrados.</p>
        )}
        <ul>
          {users.map(user => (
            <li key={user.id}>
              <span>{user.name}</span>
              <span style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{user.email}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
