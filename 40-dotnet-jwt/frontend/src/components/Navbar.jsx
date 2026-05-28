import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const location = useLocation()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">JWT Auth Demo</Link>
      <div className="navbar-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
          Public
        </Link>
        {user ? (
          <>
            <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
              Dashboard
            </Link>
            <Link to="/profile" className={location.pathname === '/profile' ? 'active' : ''}>
              Profile
            </Link>
            <div className="navbar-user">
              <span>{user.name}</span>
              <button onClick={logout}>Logout</button>
            </div>
          </>
        ) : (
          <Link to="/login" className={location.pathname === '/login' ? 'active' : ''}>
            Login
          </Link>
        )}
      </div>
    </nav>
  )
}
