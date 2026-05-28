import { useState, useEffect } from 'react'
import api from '../lib/api'

export default function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [users, setUsers] = useState([])
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [form, setForm] = useState({ name: '', description: '', userId: '' })

  useEffect(() => {
    Promise.all([
      api.get('/projects'),
      api.get('/users'),
      api.get('/tasks'),
    ]).then(([pRes, uRes, tRes]) => {
      setProjects(pRes.data)
      setUsers(uRes.data)
      setTasks(tRes.data)
    }).finally(() => setLoading(false))
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post('/projects', form)
      setProjects([res.data, ...projects])
      setShowForm(false)
      setForm({ name: '', description: '', userId: '' })
    } catch (err) {
      console.error('Error al crear proyecto:', err)
    }
  }

  const getProjectTasks = (projectId) => tasks.filter((t) => t.projectId === projectId)
  const getCompletedCount = (projectId) => getProjectTasks(projectId).filter((t) => t.status === 'DONE').length
  const getProgress = (projectId) => {
    const pts = getProjectTasks(projectId)
    return pts.length ? Math.round((getCompletedCount(projectId) / pts.length) * 100) : 0
  }

  if (loading) return <div className="loading">Cargando proyectos...</div>

  return (
    <div className="projects-page">
      <div className="page-header">
        <h2>Proyectos</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          + Nuevo Proyecto
        </button>
      </div>

      {showForm && (
        <form className="create-form" onSubmit={handleCreate}>
          <input
            placeholder="Nombre del proyecto"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <textarea
            placeholder="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <select value={form.userId} onChange={(e) => setForm({ ...form, userId: e.target.value })} required>
            <option value="">Seleccionar usuario...</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Crear</button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancelar</button>
          </div>
        </form>
      )}

      <div className="project-list">
        {projects.map((project) => {
          const progress = getProgress(project.id)
          const projectTasks = getProjectTasks(project.id)
          return (
            <div
              key={project.id}
              className={`project-card ${selectedProject?.id === project.id ? 'selected' : ''}`}
              onClick={() => setSelectedProject(selectedProject?.id === project.id ? null : project)}
            >
              <div className="project-header">
                <h3>{project.name}</h3>
                <span className="project-user">{project.user?.name}</span>
              </div>
              <p className="project-desc">{project.description}</p>
              <div className="project-stats">
                <span>Tareas: {project._count?.tasks || projectTasks.length}</span>
                <span>Completadas: {getCompletedCount(project.id)}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
              <span className="progress-text">{progress}% completo</span>

              {selectedProject?.id === project.id && (
                <div className="project-tasks">
                  <h4>Tareas del proyecto</h4>
                  {projectTasks.length === 0 ? (
                    <p className="empty">No hay tareas en este proyecto.</p>
                  ) : (
                    <ul>
                      {projectTasks.map((t) => (
                        <li key={t.id} className={`task-item status-${t.status.toLowerCase()}`}>
                          <span className="task-title">{t.title}</span>
                          <span className={`priority-tag ${t.priority.toLowerCase()}`}>{t.priority}</span>
                          <span className="task-status">{t.status.replace('_', ' ')}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
