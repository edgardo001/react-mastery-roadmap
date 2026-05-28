import { useAuth } from '../context/AuthContext'

export default function ProfilePage() {
  const { user } = useAuth()

  return (
    <div className="container">
      <div className="card">
        <h1>Profile</h1>
        <p>Your profile information (protected endpoint).</p>
      </div>

      <div className="card">
        <div className="info-row">
          <span className="label">Name</span>
          <span className="value">{user?.name}</span>
        </div>
        <div className="info-row">
          <span className="label">Email</span>
          <span className="value">{user?.email}</span>
        </div>
        <div className="info-row">
          <span className="label">Role</span>
          <span className="value">
            <span className={`badge badge-${user?.role?.toLowerCase()}`}>{user?.role}</span>
          </span>
        </div>
      </div>
    </div>
  )
}
