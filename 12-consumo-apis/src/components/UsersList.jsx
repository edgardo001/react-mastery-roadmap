import { useState } from 'react';
import { useUsers, useDeleteUser } from '../hooks/useUsers';

export default function UsersList({ onEdit }) {
  const { data: users, isLoading, error } = useUsers();
  const deleteMutation = useDeleteUser();
  const [deleting, setDeleting] = useState(null);

  const handleDelete = async (id) => {
    setDeleting(id);
    try {
      await deleteMutation.mutateAsync(id);
    } finally {
      setDeleting(null);
    }
  };

  if (isLoading) return (
    <div className="loading-state">
      <div className="spinner"></div>
      <p style={{ marginTop: '1rem' }}>Cargando usuarios...</p>
    </div>
  );

  if (error) return <div className="error-state">Error: {error.message}</div>;

  if (!users || users.length === 0) return (
    <div className="empty-state">
      <p>No hay usuarios disponibles</p>
    </div>
  );

  return (
    <div>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h2>Usuarios ({users.length})</h2>
        <span className="badge badge-info">GET /users</span>
      </div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Empresa</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.company?.name}</td>
              <td>
                <div className="row" style={{ marginBottom: 0 }}>
                  <button className="btn btn-sm btn-info" onClick={() => onEdit(user)}>Editar</button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(user.id)}
                    disabled={deleting === user.id}
                  >
                    {deleting === user.id ? '...' : 'Eliminar'}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
