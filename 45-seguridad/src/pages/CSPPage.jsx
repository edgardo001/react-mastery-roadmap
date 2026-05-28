import { useState } from 'react'

const directives = [
  { id: 'default-src', label: 'default-src', desc: 'Fallback para todas las directivas', options: ["'self'", "'none'"] },
  { id: 'script-src', label: 'script-src', desc: 'Controla qué scripts pueden ejecutarse', options: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "'strict-dynamic'"] },
  { id: 'style-src', label: 'style-src', desc: 'Controla qué estilos pueden aplicarse', options: ["'self'", "'unsafe-inline'"] },
  { id: 'img-src', label: 'img-src', desc: 'Controla fuentes de imágenes', options: ["'self'", 'data:', 'https:'] },
  { id: 'connect-src', label: 'connect-src', desc: 'Controla conexiones (fetch, XHR, WebSocket)', options: ["'self'", 'https:'] },
  { id: 'font-src', label: 'font-src', desc: 'Controla fuentes tipográficas', options: ["'self'", 'https:'] },
  { id: 'object-src', label: 'object-src', desc: 'Controla plugins (Flash, etc.)', options: ["'none'", "'self'"] },
  { id: 'base-uri', label: 'base-uri', desc: 'Controla la etiqueta &lt;base&gt;', options: ["'self'", "'none'"] },
  { id: 'form-action', label: 'form-action', desc: 'Controla destinos de formularios', options: ["'self'", "'none'"] },
  { id: 'frame-ancestors', label: 'frame-ancestors', desc: 'Controla incrustación en iframes (clickjacking)', options: ["'none'", "'self'"] },
  { id: 'report-uri', label: 'report-uri', desc: 'Envía reportes de violaciones CSP', options: ['/csp-report'] },
]

export default function CSPPage() {
  const [enabled, setEnabled] = useState({
    'default-src': "'self'",
    'script-src': "'self'",
    'style-src': "'self' 'unsafe-inline'",
    'img-src': "'self' data:",
    'connect-src': "'self'",
    'font-src': "'self'",
    'object-src': "'none'",
    'base-uri': "'self'",
    'form-action': "'self'",
    'frame-ancestors': "'none'",
  })
  const [nonce, setNonce] = useState('')
  const [reportUri, setReportUri] = useState('')
  const [showNonce, setShowNonce] = useState(false)
  const [logs, setLogs] = useState([])

  const toggleDirective = (id) => {
    setEnabled(prev => {
      const next = { ...prev }
      if (next[id]) {
        delete next[id]
      } else {
        next[id] = directives.find(d => d.id === id).options[0]
      }
      return next
    })
  }

  const updateValue = (id, value) => {
    setEnabled(prev => ({ ...prev, [id]: value }))
  }

  const generateCSP = () => {
    const parts = Object.entries(enabled)
      .filter(([_, v]) => v)
      .map(([k, v]) => `${k} ${v}`)
    if (showNonce && nonce) {
      parts.push(`script-src 'nonce-${nonce}'`)
    }
    if (reportUri) {
      parts.push(`report-uri ${reportUri}`)
    }
    return parts.join('; ')
  }

  const simulateBlock = () => {
    const blocked = [
      { url: 'https://evil.com/malicious.js', directive: 'script-src', time: new Date().toLocaleTimeString() },
      { url: 'https://attacker.net/steal.png', directive: 'img-src', time: new Date().toLocaleTimeString() },
    ]
    setLogs(prev => [...blocked, ...prev].slice(0, 10))
  }

  return (
    <div>
      <h1>🛡️ Content Security Policy (CSP)</h1>
      <p>
        CSP es una capa de seguridad que ayuda a detectar y mitigar ataques como XSS y data injection.
        Funciona mediante cabeceras HTTP que indican al navegador qué recursos puede cargar.
      </p>

      <div className="grid-2" style={{ marginTop: '1.5rem' }}>
        <div>
          <h2>Constructor interactivo de CSP</h2>
          <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>Activa directivas y configura valores.</p>

          <div style={{ marginTop: '1rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <input type="checkbox" checked={showNonce} onChange={e => setShowNonce(e.target.checked)} />
              Usar nonce (script-src)
            </label>
            {showNonce && (
              <input
                value={nonce}
                onChange={e => setNonce(e.target.value)}
                placeholder="Ej: R2d3AxC5..."
                style={{ marginBottom: 8, width: 280 }}
              />
            )}
            <label style={{ display: 'block', marginBottom: 4 }}>report-uri:</label>
            <input
              value={reportUri}
              onChange={e => setReportUri(e.target.value)}
              placeholder="/csp-report"
              style={{ marginBottom: 16, width: 280 }}
            />
          </div>

          {directives.filter(d => d.id !== 'report-uri').map(d => (
            <div key={d.id} className="card" style={{ padding: '0.75rem 1rem', marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <input
                  type="checkbox"
                  checked={!!enabled[d.id]}
                  onChange={() => toggleDirective(d.id)}
                />
                <strong style={{ fontSize: '0.9rem', minWidth: 140 }}>{d.label}</strong>
                {enabled[d.id] ? (
                  <select
                    value={enabled[d.id]}
                    onChange={e => updateValue(d.id, e.target.value)}
                    style={{ width: 'auto', margin: 0, padding: '2px 6px', fontSize: '0.8rem' }}
                  >
                    {d.options.map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <span style={{ color: '#f85149', fontSize: '0.8rem' }}>Desactivado</span>
                )}
              </div>
              <div style={{ fontSize: '0.8rem', color: '#8b949e', marginTop: 4, marginLeft: 28 }}>
                {d.desc}
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="card">
            <h3>Generated CSP Header</h3>
            <div className="header-block">
              Content-Security-Policy: {generateCSP()}
            </div>
            <button onClick={() => navigator.clipboard.writeText(generateCSP())} style={{ marginTop: 8 }}>
              Copiar CSP
            </button>
          </div>

          <div className="card">
            <h3>🧪 Nonce explicado</h3>
            <p style={{ fontSize: '0.9rem', color: '#8b949e' }}>
              Un <strong>nonce</strong> (number used once) es un valor criptográfico aleatorio que se
              genera por cada solicitud. Se añade al CSP y a los scripts inline:
            </p>
            <pre><code>{`<!-- Servidor genera: nonce="R2d3AxC5" -->
<script nonce="R2d3AxC5">
  // Este script se ejecuta
</script>
<script>
  // Este script NO se ejecuta (sin nonce)
</script>`}</code></pre>
            <p style={{ fontSize: '0.9rem', color: '#8b949e' }}>
              CSP: <code>script-src 'nonce-R2d3AxC5'</code>
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>🚫 Reportes de violaciones</h3>
              <button onClick={simulateBlock} style={{ fontSize: '0.8rem', padding: '4px 12px' }}>
                Simular bloqueo
              </button>
            </div>
            {logs.length === 0 ? (
              <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
                Haz clic en "Simular bloqueo" para ver cómo se reportarían las violaciones CSP.
              </p>
            ) : (
              <div>
                {logs.map((log, i) => (
                  <div key={i} style={{
                    padding: '6px 10px',
                    background: 'var(--danger-bg)',
                    border: '1px solid #f85149',
                    borderRadius: 4,
                    marginBottom: 4,
                    fontSize: '0.8rem',
                  }}>
                    <span style={{ color: '#f85149' }}>🚫</span> {log.time} —{' '}
                    <strong>{log.directive}</strong> bloqueó <code>{log.url}</code>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card warning">
            <h3>⚠️ Strict CSP</h3>
            <p style={{ fontSize: '0.9rem' }}>
              El enfoque recomendado es <strong>Strict CSP</strong>: usa nonces o hashes en lugar de
              listas blancas de dominios. Esto evita que un atacante inyecte scripts aunque
              encuentre un CDN vulnerable.
            </p>
            <pre><code>{`// Strict CSP recomendado
script-src 'nonce-{random}' 'strict-dynamic';
object-src 'none';
base-uri 'none';`}</code></pre>
          </div>
        </div>
      </div>
    </div>
  )
}
