import { useState, useEffect, useCallback } from 'react';
import { userRepository } from '../infrastructure/UserRepository';
import { UserForm } from './UserForm';
import { useAuth } from '../../auth/infrastructure/AuthContext';

export function UsersPage() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const loadUsers = useCallback(async () => {
    const data = await userRepository.findAll();
    setUsers(data);
  }, []);

  useEffect(() => { loadUsers(); }, [loadUsers]);

  const handleCreate = async (data) => {
    await userRepository.save(data);
    setShowForm(false);
    loadUsers();
  };

  const handleUpdate = async (data) => {
    await userRepository.update(editing.id, data);
    setEditing(null);
    loadUsers();
  };

  const handleDelete = async (id) => {
    await userRepository.delete(id);
    loadUsers();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Gestión de Usuarios</h1>
        {user?.isAdmin() && !showForm && !editing && (
          <button onClick={() => setShowForm(true)}>+ Nuevo</button>
        )}
      </div>

      {(showForm || editing) && (
        <div className="modal-overlay" onClick={() => { setShowForm(false); setEditing(null); }}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h2>{editing ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
            <UserForm onSubmit={editing ? handleUpdate : handleCreate} initial={editing} />
            <button className="secondary" style={{ marginTop: '1rem' }} onClick={() => { setShowForm(false); setEditing(null); }}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="card">
        <table>
          <thead>
            <tr><th>ID</th><th>Nombre</th><th>Email</th><th>Rol</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><span className={`tag tag-${u.role === 'admin' ? 'purple' : 'blue'}`}>{u.role}</span></td>
                <td>
                  {user?.isAdmin() && (
                    <>
                      <button className="secondary" style={{ marginRight: '0.5rem', padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        onClick={() => setEditing(u)}>Editar</button>
                      <button className="danger" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        onClick={() => handleDelete(u.id)}>Eliminar</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
