import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../lib/axios'

export default function DashboardPage() {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/users')
      .then(({ data }) => setUsers(data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="container">
      <div className="card">
        <h1>Dashboard</h1>
        <p>Welcome, <strong>{user?.name}</strong>! This is a protected page.</p>
        <p style={{ marginTop: '0.5rem' }}>
          Your role: <span className={`badge badge-${user?.role?.toLowerCase()}`}>{user?.role}</span>
        </p>
      </div>

      <div className="card">
        <h1>All Users</h1>
        {loading ? (
          <div className="loading">Loading users...</div>
        ) : (
          <div>
            {users.map((u) => (
              <div className="info-row" key={u.id}>
                <span className="label">{u.name}</span>
                <span className="value">
                  {u.email} &middot;{' '}
                  <span className={`badge badge-${u.role.toLowerCase()}`}>{u.role}</span>
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
