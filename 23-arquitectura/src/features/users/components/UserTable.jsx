import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUsers, useDeleteUser } from '../hooks/useUsers';
import Modal from '../../../components/ui/Modal';

export default function UserTable() {
  const { data, isLoading, isError } = useUsers();
  const deleteMutation = useDeleteUser();
  const navigate = useNavigate();
  const [deleteTarget, setDeleteTarget] = useState(null);

  if (isLoading) return <div className="page-content"><p>Cargando usuarios...</p></div>;
  if (isError) return <div className="page-content"><p>Error al cargar usuarios</p></div>;

  const users = data?.data || [];

  return (
    <div className="page-content">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Usuarios</h1>
          <p>Gestión de usuarios del sistema ({users.length} total)</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/users/new')}>+ Nuevo Usuario</button>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Estado</th>
              <th>Creado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td><span className={`badge ${user.role}`}>{user.role}</span></td>
                <td><span className={`badge ${user.status}`}>{user.status}</span></td>
                <td>{user.createdAt}</td>
                <td>
                  <div className="btn-group">
                    <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/users/edit/${user.id}`)}>Editar</button>
                    <button className="btn btn-danger btn-sm" onClick={() => setDeleteTarget(user)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deleteTarget && (
        <Modal title="Confirmar Eliminación" onClose={() => setDeleteTarget(null)}>
          <p>¿Estás seguro de eliminar a <strong>{deleteTarget.name}</strong>?</p>
          <div className="modal-actions">
            <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancelar</button>
            <button className="btn btn-danger" onClick={() => { deleteMutation.mutate(deleteTarget.id); setDeleteTarget(null); }}>
              {deleteMutation.isPending ? 'Eliminando...' : 'Eliminar'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
