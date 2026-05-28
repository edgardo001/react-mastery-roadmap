import { useState, useEffect } from 'react';
import { useCreateUser, useUpdateUser } from '../hooks/useUsers';

const emptyForm = { name: '', email: '', phone: '', company: { name: '' } };

export default function UserForm({ editUser, onClearEdit }) {
  const [form, setForm] = useState(emptyForm);
  const createMutation = useCreateUser();
  const updateMutation = useUpdateUser();

  useEffect(() => {
    if (editUser) {
      setForm({
        name: editUser.name || '',
        email: editUser.email || '',
        phone: editUser.phone || '',
        company: { name: editUser.company?.name || '' },
      });
    } else {
      setForm(emptyForm);
    }
  }, [editUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'company') setForm(f => ({ ...f, company: { name: value } }));
    else setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    if (editUser) {
      await updateMutation.mutateAsync({ id: editUser.id, data: payload });
    } else {
      await createMutation.mutateAsync(payload);
    }
    setForm(emptyForm);
    onClearEdit?.();
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div>
      <h2>{editUser ? 'Editar Usuario' : 'Crear Usuario'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <input name="name" placeholder="Nombre" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        </div>
        <div className="row">
          <input name="phone" placeholder="Teléfono" value={form.phone} onChange={handleChange} />
          <input name="company" placeholder="Empresa" value={form.company.name} onChange={handleChange} />
        </div>
        <div className="row">
          <button type="submit" className="btn btn-sm btn-success" disabled={isPending}>
            {isPending ? 'Guardando...' : editUser ? 'Actualizar' : 'Crear'}
          </button>
          {editUser && (
            <button type="button" className="btn btn-sm btn-outline" onClick={() => { setForm(emptyForm); onClearEdit?.(); }}>
              Cancelar
            </button>
          )}
          <span className="badge badge-warning">
            {editUser ? 'PUT /users/:id' : 'POST /users'}
          </span>
        </div>
      </form>
      {(createMutation.isSuccess || updateMutation.isSuccess) && (
        <p className="text-success" style={{ marginTop: '0.5rem' }}>
          ✓ Usuario {editUser ? 'actualizado' : 'creado'} exitosamente
        </p>
      )}
      {(createMutation.isError || updateMutation.isError) && (
        <p className="text-accent" style={{ marginTop: '0.5rem' }}>
          Error: {(createMutation.error || updateMutation.error)?.message}
        </p>
      )}
    </div>
  );
}
