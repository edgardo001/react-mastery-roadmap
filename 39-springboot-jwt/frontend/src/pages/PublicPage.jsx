import { useState, useEffect } from 'react'
import api from '../lib/axios'

export default function PublicPage() {
  const [info, setInfo] = useState(null)

  useEffect(() => {
    api.get('/public/info')
      .then(({ data }) => setInfo(data))
      .catch(console.error)
  }, [])

  return (
    <div className="container">
      <div className="card">
        <h1>Public Page</h1>
        <p>This page is accessible without authentication.</p>
        {info && (
          <div style={{ marginTop: '1rem', padding: '1rem', background: '#f5f5f5', borderRadius: '6px' }}>
            <p><strong>API Response:</strong></p>
            <p>{info.message}</p>
            <p style={{ marginTop: '0.25rem', color: '#888' }}>Version: {info.version}</p>
          </div>
        )}
      </div>

      <div className="card">
        <h1>About This Demo</h1>
        <p>
          This application demonstrates a complete JWT authentication flow with Spring Boot and React.
        </p>
        <ul style={{ marginTop: '0.75rem', paddingLeft: '1.25rem', color: '#666' }}>
          <li>Login with email and password to receive access + refresh tokens</li>
          <li>Protected pages require a valid JWT token</li>
          <li>Automatic token refresh when access token expires</li>
          <li>Access tokens expire in 15 minutes, refresh tokens in 7 days</li>
        </ul>
      </div>
    </div>
  )
}
