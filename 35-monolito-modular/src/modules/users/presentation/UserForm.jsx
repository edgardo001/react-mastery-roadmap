import { useState } from 'react';

export function UserForm({ onSubmit, initial }) {
  const [name, setName] = useState(initial?.name || '');
  const [email, setEmail] = useState(initial?.email || '');
  const [role, setRole] = useState(initial?.role || 'user');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim()) {
      setError('Todos los campos son requeridos');
      return;
    }
    onSubmit({ name, email, role });
    if (!initial) { setName(''); setEmail(''); setRole('user'); }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Nombre</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Nombre completo" />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="email@test.com" />
      </div>
      <div className="form-group">
        <label>Rol</label>
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option value="user">Usuario</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      <button type="submit">{initial ? 'Actualizar' : 'Crear Usuario'}</button>
    </form>
  );
}
