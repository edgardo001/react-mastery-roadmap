import { useState } from 'react'
import { useQuery, useMutation } from '@apollo/client'
import { GET_TASKS } from '../graphql/queries'
import { CREATE_TASK, UPDATE_TASK, DELETE_TASK } from '../graphql/mutations'
import '../TaskManager.css'

function TaskManagerPage() {
  const [title, setTitle] = useState('')
  const [filter, setFilter] = useState('all')

  const { loading, error, data } = useQuery(GET_TASKS, {
    variables: {
      options: { paginate: { page: 1, limit: 50 } },
    },
  })

  const [createTask] = useMutation(CREATE_TASK, {
    update: (cache, { data: newTask }) => {
      const existing = cache.readQuery({
        query: GET_TASKS,
        variables: { options: { paginate: { page: 1, limit: 50 } } },
      })
      if (existing && newTask?.createTodo) {
        cache.writeQuery({
          query: GET_TASKS,
          variables: { options: { paginate: { page: 1, limit: 50 } } },
          data: {
            todos: {
              ...existing.todos,
              data: [newTask.createTodo, ...existing.todos.data],
            },
          },
        })
      }
    },
  })

  const [updateTask] = useMutation(UPDATE_TASK)

  const [deleteTask] = useMutation(DELETE_TASK, {
    update: (cache, { data }) => {
      const existing = cache.readQuery({
        query: GET_TASKS,
        variables: { options: { paginate: { page: 1, limit: 50 } } },
      })
      if (existing) {
        cache.writeQuery({
          query: GET_TASKS,
          variables: { options: { paginate: { page: 1, limit: 50 } } },
          data: {
            todos: {
              ...existing.todos,
              data: existing.todos.data.filter((t) => t.id !== data.deleteTodo),
            },
          },
        })
      }
    },
  })

  const handleCreate = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    createTask({
      variables: { input: { title, completed: false } },
      optimisticResponse: {
        createTodo: {
          __typename: 'Todo',
          id: `temp-${Date.now()}`,
          title,
          completed: false,
          user: { __typename: 'User', id: '1', name: 'Tú' },
        },
      },
    })
    setTitle('')
  }

  const handleToggle = (task) => {
    updateTask({
      variables: { id: task.id, input: { completed: !task.completed } },
      optimisticResponse: {
        updateTodo: {
          __typename: 'Todo',
          id: task.id,
          title: task.title,
          completed: !task.completed,
          user: task.user,
        },
      },
    })
  }

  const handleDelete = (id) => {
    deleteTask({
      variables: { id },
      optimisticResponse: {
        deleteTodo: id,
      },
    })
  }

  if (loading && !data) return <div className="loading">Cargando tareas...</div>
  if (error) return <div className="error">Error: {error.message}</div>

  const tasks = data?.todos?.data || []
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  return (
    <div className="page">
      <h1>Task Manager</h1>

      <form className="task-form" onSubmit={handleCreate}>
        <input
          placeholder="Nueva tarea..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="btn" type="submit">
          Agregar
        </button>
      </form>

      <div className="task-filters">
        <button
          className={`btn btn-filter ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Todas
        </button>
        <button
          className={`btn btn-filter ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pendientes
        </button>
        <button
          className={`btn btn-filter ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completadas
        </button>
      </div>

      <div className="task-list">
        {filteredTasks.map((task) => (
          <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <label className="task-checkbox">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggle(task)}
              />
              <span className="checkmark" />
            </label>
            <span className="task-title">{task.title}</span>
            <button className="btn-delete" onClick={() => handleDelete(task.id)}>
              &times;
            </button>
          </div>
        ))}
        {filteredTasks.length === 0 && (
          <p className="text-muted">No hay tareas {filter !== 'all' ? (filter === 'completed' ? 'completadas' : 'pendientes') : ''}</p>
        )}
      </div>
    </div>
  )
}

export default TaskManagerPage
