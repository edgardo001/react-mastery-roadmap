import { useState, useEffect } from 'react'
import api from '../lib/api'

export default function UsersPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)
  const [userDetail, setUserDetail] = useState(null)

  useEffect(() => {
    api.get('/users').then((res) => {
      setUsers(res.data)
    }).finally(() => setLoading(false))
  }, [])

  const handleSelect = async (user) => {
    if (selectedUser === user.id) {
      setSelectedUser(null)
      setUserDetail(null)
      return
    }
    setSelectedUser(user.id)
    try {
      const res = await api.get(`/users/${user.id}`)
      setUserDetail(res.data)
    } catch (err) {
      console.error('Error al cargar detalle:', err)
    }
  }

  if (loading) return <div className="loading">Cargando usuarios...</div>

  return (
    <div className="users-page">
      <div className="page-header">
        <h2>Directorio de Usuarios</h2>
      </div>

      <div className="user-grid">
        {users.map((user) => (
          <div
            key={user.id}
            className={`user-card ${selectedUser === user.id ? 'selected' : ''}`}
            onClick={() => handleSelect(user)}
          >
            <div className="user-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3>{user.name}</h3>
            <p className="user-email">{user.email}</p>
            <span className={`role-badge ${user.role.toLowerCase()}`}>{user.role}</span>
            <div className="user-stats">
              <div className="stat">
                <span className="stat-value">{user._count?.tasks || 0}</span>
                <span className="stat-label">Tareas</span>
              </div>
              <div className="stat">
                <span className="stat-value">{user._count?.projects || 0}</span>
                <span className="stat-label">Proyectos</span>
              </div>
            </div>

            {selectedUser === user.id && userDetail && (
              <div className="user-detail">
                <div className="detail-section">
                  <h4>Proyectos ({userDetail.projects?.length || 0})</h4>
                  {userDetail.projects?.length === 0 ? (
                    <p className="empty">Sin proyectos.</p>
                  ) : (
                    <ul>
                      {userDetail.projects?.map((p) => (
                        <li key={p.id}>{p.name}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="detail-section">
                  <h4>Tareas ({userDetail.tasks?.length || 0})</h4>
                  {userDetail.tasks?.length === 0 ? (
                    <p className="empty">Sin tareas.</p>
                  ) : (
                    <ul>
                      {userDetail.tasks?.map((t) => (
                        <li key={t.id}>
                          {t.title}
                          <span className={`priority-tag ${t.priority.toLowerCase()}`}>{t.priority}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
