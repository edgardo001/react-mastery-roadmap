import { useState, useEffect, useCallback } from 'react'
import api from '../lib/api'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'

const columns = [
  { key: 'TODO', label: 'Por hacer', icon: '📋' },
  { key: 'IN_PROGRESS', label: 'En progreso', icon: '🔄' },
  { key: 'DONE', label: 'Completado', icon: '✅' },
]

export default function TaskBoardPage() {
  const [tasks, setTasks] = useState([])
  const [users, setUsers] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [filterPriority, setFilterPriority] = useState('')
  const [filterUser, setFilterUser] = useState('')
  const [draggedTask, setDraggedTask] = useState(null)

  const fetchTasks = useCallback(async () => {
    try {
      const params = {}
      if (filterPriority) params.priority = filterPriority
      if (filterUser) params.userId = filterUser
      const res = await api.get('/tasks', { params })
      setTasks(res.data)
    } catch (err) {
      console.error('Error al cargar tareas:', err)
    }
  }, [filterPriority, filterUser])

  const fetchUsers = useCallback(async () => {
    try {
      const res = await api.get('/users')
      setUsers(res.data)
    } catch (err) {
      console.error('Error al cargar usuarios:', err)
    }
  }, [])

  const fetchProjects = useCallback(async () => {
    try {
      const res = await api.get('/projects')
      setProjects(res.data)
    } catch (err) {
      console.error('Error al cargar proyectos:', err)
    }
  }, [])

  useEffect(() => {
    Promise.all([fetchTasks(), fetchUsers(), fetchProjects()]).finally(() => setLoading(false))
  }, [fetchTasks, fetchUsers, fetchProjects])

  const handleDrop = async (e, newStatus) => {
    e.preventDefault()
    if (draggedTask && draggedTask.status !== newStatus) {
      try {
        await api.patch(`/tasks/${draggedTask.id}`, { status: newStatus })
        setTasks((prev) =>
          prev.map((t) => (t.id === draggedTask.id ? { ...t, status: newStatus } : t))
        )
      } catch (err) {
        console.error('Error al actualizar estado:', err)
      }
    }
    setDraggedTask(null)
  }

  const handleDragStart = (e, task) => {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => e.preventDefault()

  const handleSaved = () => {
    setShowForm(false)
    setEditingTask(null)
    fetchTasks()
  }

  const handleEdit = (task) => {
    setEditingTask(task)
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('¿Eliminar esta tarea?')) return
    try {
      await api.delete(`/tasks/${id}`)
      fetchTasks()
    } catch (err) {
      console.error('Error al eliminar tarea:', err)
    }
  }

  const groupedTasks = {}
  columns.forEach((col) => {
    groupedTasks[col.key] = tasks.filter((t) => t.status === col.key)
  })

  if (loading) return <div className="loading">Cargando tareas...</div>

  return (
    <div className="task-board-page">
      <div className="page-header">
        <h2>Tablero de Tareas</h2>
        <div className="filters">
          <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
            <option value="">Todas las prioridades</option>
            <option value="URGENT">Urgente</option>
            <option value="HIGH">Alta</option>
            <option value="MEDIUM">Media</option>
            <option value="LOW">Baja</option>
          </select>
          <select value={filterUser} onChange={(e) => setFilterUser(e.target.value)}>
            <option value="">Todos los usuarios</option>
            {users.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
          <button className="btn btn-primary" onClick={() => { setEditingTask(null); setShowForm(true) }}>
            + Nueva Tarea
          </button>
        </div>
      </div>

      <div className="kanban-board">
        {columns.map((col) => (
          <div
            key={col.key}
            className="kanban-column"
            onDrop={(e) => handleDrop(e, col.key)}
            onDragOver={handleDragOver}
          >
            <div className="column-header">
              <span>{col.icon}</span>
              <h3>{col.label}</h3>
              <span className="count">{groupedTasks[col.key]?.length || 0}</span>
            </div>
            <div className="column-cards">
              {groupedTasks[col.key]?.map((task) => (
                <div key={task.id} className="card-wrapper">
                  <TaskCard task={task} onDragStart={handleDragStart} onClick={handleEdit} />
                  <button className="btn-delete" onClick={() => handleDelete(task.id)} title="Eliminar">
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <TaskForm
          task={editingTask}
          onClose={() => { setShowForm(false); setEditingTask(null) }}
          onSaved={handleSaved}
          users={users}
          projects={projects}
        />
      )}
    </div>
  )
}
