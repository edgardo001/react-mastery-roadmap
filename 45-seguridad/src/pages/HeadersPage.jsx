import { useState } from 'react'
import { getSecureHeaders } from '../lib/security'

const headerDetails = [
  {
    id: 'Content-Security-Policy',
    label: 'Content-Security-Policy',
    desc: 'Controla qué recursos puede cargar el navegador. Previene XSS y data injection.',
    default: getSecureHeaders()['Content-Security-Policy'],
  },
  {
    id: 'X-Frame-Options',
    label: 'X-Frame-Options',
    desc: 'Evita clickjacking al controlar si la página puede mostrarse en un iframe.',
    default: 'DENY',
    options: ['DENY', 'SAMEORIGIN', 'ALLOW-FROM *'],
  },
  {
    id: 'Strict-Transport-Security',
    label: 'Strict-Transport-Security (HSTS)',
    desc: 'Obliga al navegador a usar HTTPS siempre. Previene SSL stripping.',
    default: 'max-age=31536000; includeSubDomains; preload',
  },
  {
    id: 'X-Content-Type-Options',
    label: 'X-Content-Type-Options',
    desc: 'Evita MIME sniffing. El navegador debe respetar el Content-Type declarado.',
    default: 'nosniff',
    options: ['nosniff'],
  },
  {
    id: 'Referrer-Policy',
    label: 'Referrer-Policy',
    desc: 'Controla cuánta información de la URL se envía en el header Referer.',
    default: 'strict-origin-when-cross-origin',
    options: ['no-referrer', 'same-origin', 'strict-origin', 'strict-origin-when-cross-origin'],
  },
  {
    id: 'Permissions-Policy',
    label: 'Permissions-Policy',
    desc: 'Controla qué APIs del navegador puede usar la página (cámara, micrófono, geolocalización).',
    default: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
]

export default function HeadersPage() {
  const [enabled, setEnabled] = useState(() => {
    const h = {}
    headerDetails.forEach(d => { h[d.id] = d.default })
    return h
  })

  const toggle = (id) => {
    setEnabled(prev => {
      const next = { ...prev }
      if (next[id]) {
        delete next[id]
      } else {
        next[id] = headerDetails.find(d => d.id === id).default
      }
      return next
    })
  }

  const setValue = (id, value) => {
    setEnabled(prev => ({ ...prev, [id]: value }))
  }

  const generatedHeaders = Object.entries(enabled)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')

  const score = Object.keys(enabled).length
  const maxScore = headerDetails.length

  return (
    <div>
      <h1>🛡️ Security Headers Dashboard</h1>
      <p>
        Las cabeceras de seguridad HTTP son la primera línea de defensa.
        Este dashboard te permite configurarlas y entender cómo protegen tu aplicación.
      </p>

      <div className="card" style={{ marginTop: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Seguridad: {score}/{maxScore}</h2>
          <div style={{
            width: 200,
            height: 8,
            background: '#21262d',
            borderRadius: 4,
            overflow: 'hidden',
          }}>
            <div style={{
              width: `${(score / maxScore) * 100}%`,
              height: '100%',
              background: score === maxScore ? '#3fb950' : score >= 4 ? '#d29922' : '#f85149',
              borderRadius: 4,
              transition: 'width 0.3s',
            }} />
          </div>
        </div>
        {score === maxScore ? (
          <p className="success-text" style={{ fontSize: '0.9rem' }}>✅ Excelente — todas las cabeceras activas</p>
        ) : (
          <p className="error-text" style={{ fontSize: '0.9rem' }}>
            ⚠️ Activa las {maxScore - score} cabeceras faltantes para máxima protección
          </p>
        )}
      </div>

      <div className="grid-2">
        <div>
          <h2>Configuración de cabeceras</h2>
          {headerDetails.map(d => (
            <div key={d.id} className="card" style={{ padding: '0.75rem 1rem', marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <input
                  type="checkbox"
                  checked={!!enabled[d.id]}
                  onChange={() => toggle(d.id)}
                  style={{ marginTop: 3, width: 'auto' }}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '0.9rem' }}>{d.label}</strong>
                    {d.options && enabled[d.id] && (
                      <select
                        value={enabled[d.id]}
                        onChange={e => setValue(d.id, e.target.value)}
                        style={{ width: 'auto', margin: 0, padding: '2px 6px', fontSize: '0.75rem' }}
                      >
                        {d.options.map(o => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    )}
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#8b949e', marginTop: 4 }}>
                    {d.desc}
                  </p>
                  {enabled[d.id] && (
                    <div style={{
                      fontSize: '0.75rem',
                      fontFamily: 'monospace',
                      color: '#58a6ff',
                      marginTop: 4,
                      wordBreak: 'break-all',
                    }}>
                      {d.id}: {enabled[d.id]}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="card">
            <h2>📋 Cabeceras generadas</h2>
            <p style={{ fontSize: '0.85rem', color: '#8b949e', marginBottom: 8 }}>
              Copia estas cabeceras a tu configuración de servidor (Nginx, Apache, CDN, o middleware).
            </p>
            <div className="header-block">
              {generatedHeaders || 'Ninguna cabecera seleccionada'}
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(generatedHeaders)}
              style={{ marginTop: 8 }}
              disabled={!generatedHeaders}
            >
              Copiar cabeceras
            </button>
          </div>

          <div className="card warning" style={{ marginTop: '1rem' }}>
            <h3>⚠️ Implementación en producción</h3>
            <p style={{ fontSize: '0.9rem' }}>
              Agrega estas cabeceras en tu servidor web o middleware:
            </p>
            <pre><code>{`// Ejemplo con Helmet (Node.js)
import helmet from 'helmet'
app.use(helmet())

// O configurando manualmente
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self'")
  res.setHeader('X-Frame-Options', 'DENY')
  // ... más cabeceras
  next()
})`}</code></pre>
          </div>

          <div className="card" style={{ marginTop: '1rem' }}>
            <h3>🔍 Verifica tu sitio</h3>
            <p style={{ fontSize: '0.9rem', color: '#8b949e' }}>
              Usa estas herramientas para verificar las cabeceras de seguridad de tu sitio:
            </p>
            <ul>
              <li><a href="https://securityheaders.com" target="_blank">securityheaders.com</a></li>
              <li><a href="https://csp-evaluator.withgoogle.com" target="_blank">CSP Evaluator (Google)</a></li>
              <li><a href="https://observatory.mozilla.org" target="_blank">Mozilla Observatory</a></li>
              <li><code>curl -I https://tusitio.com</code></li>
            </ul>
          </div>
        </div>
      </div>

      <section style={{ marginTop: '1.5rem' }}>
        <h2>📖 Explicación de cada cabecera</h2>
        <div className="grid-3">
          <div className="card">
            <h4>Content-Security-Policy</h4>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              Previene XSS, data injection, y clickjacking. Es la cabecera más importante.
              Define qué recursos pueden cargarse y desde qué orígenes.
            </p>
          </div>
          <div className="card">
            <h4>X-Frame-Options</h4>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              Previene <strong>clickjacking</strong>. DENY impide que la página se muestre en
              cualquier iframe. SAMEORIGIN solo permite iframes del mismo origen.
            </p>
          </div>
          <div className="card">
            <h4>Strict-Transport-Security</h4>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              <strong>HSTS</strong> obliga al navegador a usar HTTPS. Previene ataques
              man-in-the-middle y SSL stripping. Incluye <code>preload</code> para listas de HSTS.
            </p>
          </div>
          <div className="card">
            <h4>X-Content-Type-Options</h4>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              Evita que el navegador "adivine" el tipo MIME (MIME sniffing).
              Con <code>nosniff</code>, el navegador respeta el Content-Type del servidor.
            </p>
          </div>
          <div className="card">
            <h4>Referrer-Policy</h4>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              Controla qué información de la URL se envía en la cabecera Referer
              al navegar a otros sitios. Protege contra información sensible en la URL.
            </p>
          </div>
          <div className="card">
            <h4>Permissions-Policy</h4>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              Controla el acceso a APIs del navegador (cámara, micrófono, geolocalización).
              Antes llamado Feature-Policy. Puedes deshabilitar funciones que no uses.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
