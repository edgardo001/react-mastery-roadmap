import { useState } from 'react'
import { generateCSRFToken, validateCSRFToken } from '../lib/security'

export default function CSRFPage() {
  const [storedToken] = useState(() => generateCSRFToken())
  const [submittedToken, setSubmittedToken] = useState('')
  const [result, setResult] = useState(null)
  const [sameSite, setSameSite] = useState('lax')

  const handleSubmit = (e) => {
    e.preventDefault()
    const valid = validateCSRFToken(submittedToken, storedToken)
    setResult(valid ? '✅ Token válido. Solicitud procesada.' : '❌ Token inválido. Posible ataque CSRF detectado.')
  }

  return (
    <div>
      <h1>🛡️ Cross-Site Request Forgery (CSRF)</h1>
      <p>
        CSRF engaña al navegador de una víctima para que ejecute acciones no deseadas
        en una aplicación donde está autenticada. También conocido como "one-click attack".
      </p>

      <div className="grid-2" style={{ marginTop: '1.5rem' }}>
        <div>
          <section>
            <h2>📐 Diagrama de ataque CSRF</h2>
            <div className="card" style={{ fontFamily: 'monospace', fontSize: '0.85rem', lineHeight: 1.8 }}>
              <pre style={{ border: 'none', background: 'none', padding: 0, margin: 0 }}>{`
  Víctima                    Banco                Atacante
    │                          │                     │
    │── login ────────────────►│                     │
    │◄── cookie: session ──────│                     │
    │                          │                     │
    │── visita sitio ───────────────────────────────►│
    │                          │                     │
    │◄── página con ────────────────────────────────│
    │    &lt;img src="banco.com/  │                     │
    │    transferir?cuenta=    │                     │
    │    atacante&monto=1000"  │                     │
    │                          │                     │
    │── GET /transferir ──────►│ (cookie se envía    │
    │                          │  automáticamente)   │
    │◄── transferencia ────────│                     │
    │    realizada             │                     │
              `}</pre>
            </div>
          </section>

          <section style={{ marginTop: '1rem' }}>
            <h2>🍪 SameSite Cookies</h2>
            <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              El atributo <code>SameSite</code> en cookies controla cuándo se envían en solicitudes cross-site:
            </p>
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <select
                  value={sameSite}
                  onChange={e => setSameSite(e.target.value)}
                  style={{ width: 'auto', margin: 0 }}
                >
                  <option value="strict">Strict</option>
                  <option value="lax">Lax</option>
                  <option value="none">None</option>
                </select>
                <span style={{ fontSize: '0.85rem', color: '#8b949e' }}>
                  {sameSite === 'strict' && '🚫 No envía cookie en ninguna solicitud cross-site'}
                  {sameSite === 'lax' && '✅ Envía cookie en navegación top-level (GET). Es el default moderno.'}
                  {sameSite === 'none' && '⚠️ Envía cookie en todas las solicitudes cross-site. Requiere Secure.'}
                </span>
              </div>
              <pre><code>{`Set-Cookie: session=abc123; SameSite=${sameSite}; HttpOnly; Secure`}</code></pre>
            </div>
          </section>
        </div>

        <div>
          <section>
            <h2>🔄 CSRF Token Flow</h2>
            <div className="card">
              <pre style={{ border: 'none', background: 'none', padding: 0, margin: 0, fontSize: '0.85rem' }}>{`
  1. Cliente solicita formulario
  2. Servidor genera token CSRF
     y lo incluye en el form
  3. Cliente envía form + token
  4. Servidor valida token
  5. Si coincide → acción
     Si no → rechazar
              `}</pre>
            </div>
          </section>

          <section style={{ marginTop: '1rem' }}>
            <h2>📝 Simulación de formulario con CSRF Token</h2>
            <div className="card">
              <div style={{ marginBottom: 8 }}>
                <span className="badge success">Token generado:</span>
                <code style={{ marginLeft: 8, fontSize: '0.75rem' }}>{storedToken.slice(0, 16)}...</code>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Nombre:</label>
                  <input defaultValue="Usuario" placeholder="Nombre" />
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input defaultValue="user@example.com" placeholder="Email" />
                </div>
                <div className="form-group">
                  <label>CSRF Token:</label>
                  <input
                    value={submittedToken}
                    onChange={e => setSubmittedToken(e.target.value)}
                    placeholder={storedToken}
                  />
                  <span style={{ fontSize: '0.8rem', color: '#8b949e' }}>
                    Ingresa el token correcto para simular una solicitud válida.
                  </span>
                </div>
                <button type="submit">Enviar formulario</button>
              </form>
              {result && (
                <div className={`demo-output ${result.includes('✅') ? 'success-text' : 'error-text'}`} style={{ marginTop: 12 }}>
                  {result}
                </div>
              )}
              <p style={{ fontSize: '0.8rem', color: '#8b949e', marginTop: 8 }}>
                💡 Pista: copia el token de arriba o escribe cualquier otro para ver la validación.
              </p>
            </div>
          </section>

          <section style={{ marginTop: '1rem' }}>
            <h2>🛡️ Medidas de prevención</h2>
            <div className="card success">
              <ul>
                <li><strong>CSRF Tokens</strong> — Token único por sesión incluido en formularios y validado en el servidor</li>
                <li><strong>SameSite Cookies</strong> — <code>SameSite=Lax</code> o <code>Strict</code> previene envío cross-site</li>
                <li><strong>Double Submit Cookie</strong> — Enviar token en cookie y en header; servidor verifica que coincidan</li>
                <li><strong>Custom Headers</strong> — <code>X-Requested-With: XMLHttpRequest</code> (solo funciona con fetch/XHR)</li>
                <li><strong>Origin / Referer validation</strong> — Verificar cabeceras de origen en el servidor</li>
              </ul>
            </div>
          </section>
        </div>
      </div>

      <section style={{ marginTop: '1rem' }}>
        <h2>🧪 Código de ejemplo</h2>
        <div className="grid-2">
          <div className="card">
            <h3>❌ Vulnerable</h3>
            <pre><code>{`// Sin protección CSRF
app.post('/api/transfer', (req, res) => {
  const { to, amount } = req.body
  // No valida origen ni token
  transfer(to, amount)
})`}</code></pre>
          </div>
          <div className="card">
            <h3>✅ Protegido</h3>
            <pre><code>{`// Con doble cookie CSRF
app.post('/api/transfer', (req, res) => {
  const token = req.cookies['csrf-token']
  const headerToken = req.headers['x-csrf-token']
  if (!token || token !== headerToken) {
    return res.status(403).json({ error: 'CSRF detected' })
  }
  transfer(req.body.to, req.body.amount)
})`}</code></pre>
          </div>
        </div>
      </section>
    </div>
  )
}
