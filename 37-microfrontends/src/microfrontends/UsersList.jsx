import { useState, useEffect } from 'react';
import { microBus } from '../shared/EventBus';

const fakeUsers = [
  { id: 1, name: 'Ana García', email: 'ana@test.com', role: 'admin' },
  { id: 2, name: 'Carlos López', email: 'carlos@test.com', role: 'user' },
  { id: 3, name: 'María Díaz', email: 'maria@test.com', role: 'user' },
];

const fakeLoad = () => new Promise(r => setTimeout(() => r(fakeUsers), 800));

export function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setLoading(true);
    fakeLoad().then(data => { setUsers(data); setLoading(false); });
  }, []);

  useEffect(() => {
    microBus.on('user.selected', (data) => {
      setSelected(data.userId);
    });
    return () => microBus.off('user.selected');
  }, []);

  if (loading) return <div className="loading">Cargando Usuarios...</div>;

  return (
    <div className="mf-border">
      <span className="mf-label">Microfrontend: Users</span>
      <h2>Usuarios</h2>
      <div className="grid">
        {users.map(u => (
          <div key={u.id} className="card" style={{ border: selected === u.id ? '1px solid #38bdf8' : undefined }}>
            <h3>{u.name}</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{u.email}</p>
            <span className={`tag tag-${u.role === 'admin' ? 'purple' : 'blue'}`}>{u.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
