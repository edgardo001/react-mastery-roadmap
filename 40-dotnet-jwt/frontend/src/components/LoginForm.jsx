import { useState } from 'react'

export default function LoginForm({ onSubmit, error, loading }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(email, password)
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error-msg">{error}</div>}
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
        />
      </div>
      <button type="submit" className="btn" disabled={loading}>
        {loading ? 'Signing in...' : 'Sign In'}
      </button>
      <div className="demo-hint">
        <p><strong>Demo users:</strong></p>
        <p>Admin: <code>admin@test.com</code> / <code>admin123</code></p>
        <p>User: <code>user@test.com</code> / <code>user123</code></p>
      </div>
    </form>
  )
}
