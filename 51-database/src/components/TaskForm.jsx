import { useState, useEffect } from 'react'
import api from '../lib/api'

export default function TaskForm({ task, onClose, onSaved, users, projects }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'TODO',
    priority: 'MEDIUM',
    dueDate: '',
    userId: '',
    projectId: '',
  })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'TODO',
        priority: task.priority || 'MEDIUM',
        dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
        userId: String(task.userId || ''),
        projectId: String(task.projectId || ''),
      })
    }
  }, [task])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const payload = {
        ...form,
        userId: Number(form.userId),
        projectId: Number(form.projectId),
        dueDate: form.dueDate || null,
      }
      if (task) {
        await api.patch(`/tasks/${task.id}`, payload)
      } else {
        await api.post('/tasks', payload)
      }
      onSaved()
    } catch (err) {
      console.error('Error al guardar tarea:', err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{task ? 'Editar Tarea' : 'Nueva Tarea'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Título</label>
            <input id="title" name="title" value={form.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="description">Descripción</label>
            <textarea id="description" name="description" value={form.description} onChange={handleChange} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="status">Estado</label>
              <select id="status" name="status" value={form.status} onChange={handleChange}>
                <option value="TODO">Por hacer</option>
                <option value="IN_PROGRESS">En progreso</option>
                <option value="DONE">Completado</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="priority">Prioridad</label>
              <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
                <option value="LOW">Baja</option>
                <option value="MEDIUM">Media</option>
                <option value="HIGH">Alta</option>
                <option value="URGENT">Urgente</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="dueDate">Fecha de vencimiento</label>
            <input id="dueDate" name="dueDate" type="date" value={form.dueDate} onChange={handleChange} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="userId">Usuario</label>
              <select id="userId" name="userId" value={form.userId} onChange={handleChange} required>
                <option value="">Seleccionar...</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="projectId">Proyecto</label>
              <select id="projectId" name="projectId" value={form.projectId} onChange={handleChange} required>
                <option value="">Seleccionar...</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Guardando...' : task ? 'Actualizar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
