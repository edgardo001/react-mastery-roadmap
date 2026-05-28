import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useUser, useCreateUser, useUpdateUser } from '../hooks/useUsers';

export default function UserForm() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const { data: existingUser } = useUser(id);
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();

  const [form, setForm] = useState({ name: '', email: '', role: 'viewer', status: 'active' });

  useEffect(() => {
    if (isEditing && existingUser?.data) {
      const u = existingUser.data;
      setForm({ name: u.name, email: u.email, role: u.role, status: u.status });
    }
  }, [isEditing, existingUser]);

  function handleSubmit(e) {
    e.preventDefault();
    if (isEditing) {
      updateMutation.mutate({ id, data: form }, { onSuccess: () => navigate('/users') });
    } else {
      createMutation.mutate(form, { onSuccess: () => navigate('/users') });
    }
  }

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="page-content">
      <div className="page-header">
        <h1>{isEditing ? 'Editar Usuario' : 'Nuevo Usuario'}</h1>
        <p>{isEditing ? 'Modifica los datos del usuario' : 'Crea un nuevo usuario en el sistema'}</p>
      </div>

      <div className="card" style={{ maxWidth: 500 }}>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Nombre</label>
            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
          </div>
          <div className="field">
            <label>Email</label>
            <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
          </div>
          <div className="field">
            <label>Rol</label>
            <select value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="viewer">Viewer</option>
            </select>
          </div>
          <div className="field">
            <label>Estado</label>
            <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/users')}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={isPending}>
              {isPending ? 'Guardando...' : (isEditing ? 'Actualizar' : 'Crear Usuario')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
