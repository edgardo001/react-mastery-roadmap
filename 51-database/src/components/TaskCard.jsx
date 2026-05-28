const priorityColors = {
  URGENT: '#e74c3c',
  HIGH: '#e67e22',
  MEDIUM: '#f1c40f',
  LOW: '#2ecc71',
}

export default function TaskCard({ task, onDragStart, onClick }) {
  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => onDragStart && onDragStart(e, task)}
      onClick={() => onClick && onClick(task)}
    >
      <div className="task-card-header">
        <span
          className="priority-badge"
          style={{ backgroundColor: priorityColors[task.priority] || '#95a5a6' }}
        >
          {task.priority}
        </span>
        <span className="task-project">{task.project?.name}</span>
      </div>
      <h4 className="task-card-title">{task.title}</h4>
      {task.description && (
        <p className="task-card-desc">{task.description.slice(0, 80)}{task.description.length > 80 ? '...' : ''}</p>
      )}
      <div className="task-card-footer">
        <span className="task-user">{task.user?.name || 'Sin asignar'}</span>
        {task.dueDate && (
          <span className="task-date">
            {new Date(task.dueDate).toLocaleDateString('es-ES')}
          </span>
        )}
      </div>
    </div>
  )
}
