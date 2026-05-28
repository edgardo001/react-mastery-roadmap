import { useState } from 'react'
import VulnerableInput from '../components/VulnerableInput'
import SafeInput from '../components/SafeInput'

export default function XSSDemo() {
  const [activeTab, setActiveTab] = useState('demo')

  return (
    <div>
      <h1>🛡️ Cross-Site Scripting (XSS)</h1>
      <p>
        XSS permite a atacantes inyectar scripts maliciosos en páginas web visitadas por otros usuarios.
        Hay tres tipos principales:
      </p>

      <div className="grid-3" style={{ margin: '1rem 0' }}>
        <div className="card">
          <h3 style={{ color: '#d29922' }}>Reflejado</h3>
          <p style={{ fontSize: '0.9rem', color: '#8b949e' }}>
            El script malicioso viaja en la URL o en un parámetro de entrada y se "refleja" en la respuesta.
            Ejemplo: <code>?q=&lt;script&gt;alert(1)&lt;/script&gt;</code>
          </p>
        </div>
        <div className="card">
          <h3 style={{ color: '#d29922' }}>Almacenado</h3>
          <p style={{ fontSize: '0.9rem', color: '#8b949e' }}>
            El script se guarda en la base de datos (ej. comentario, perfil) y se ejecuta cuando otros usuarios lo ven.
            Es el más peligroso.
          </p>
        </div>
        <div className="card">
          <h3 style={{ color: '#d29922' }}>DOM-based</h3>
          <p style={{ fontSize: '0.9rem', color: '#8b949e' }}>
            La vulnerabilidad existe en el código JavaScript del cliente, no en el servidor.
            Usa fuentes como <code>location.hash</code> o <code>document.URL</code>.
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: '1.5rem' }}>
        <button
          onClick={() => setActiveTab('demo')}
          style={{ background: activeTab === 'demo' ? '#58a6ff' : '#21262d' }}
        >
          Demostración interactiva
        </button>
        <button
          onClick={() => setActiveTab('examples')}
          style={{ background: activeTab === 'examples' ? '#58a6ff' : '#21262d' }}
        >
          Ejemplos de código
        </button>
      </div>

      {activeTab === 'demo' ? (
        <>
          <div className="card warning">
            <h3>⚠️ Prueba tú mismo</h3>
            <p style={{ fontSize: '0.9rem' }}>
              Ingresa el siguiente payload en los campos de abajo y observa la diferencia:
            </p>
            <pre><code>{'<img src=x onerror=alert(1)>'}</code></pre>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              El componente PELIGROSO ejecutará el script. El componente SEGURO lo neutralizará.
            </p>
          </div>

          <div className="grid-2">
            <VulnerableInput label="Input peligroso:" placeholder='<img src=x onerror=alert(1)>' />
            <SafeInput mode="react" label="Input seguro (React):" placeholder='<img src=x onerror=alert(1)>' />
          </div>

          <div style={{ marginTop: '1rem' }}>
            <SafeInput mode="dompurify" label="Input sanitizado (DOMPurify):" placeholder='<b>Hola</b><script>alert(1)</script>' />
          </div>

          <div className="card" style={{ marginTop: '1rem' }}>
            <h3>¿Qué pasó?</h3>
            <ul>
              <li><strong>dangerouslySetInnerHTML</strong> — React inyecta el HTML directamente. Si contiene <code>{'<script>'}</code> o <code>{'<img onerror=...>'}</code>, se ejecuta.</li>
              <li><strong>React JSX escaping</strong> — Por defecto, React escapa todo. <code>{'<img>'}</code> se muestra como texto literal.</li>
              <li><strong>DOMPurify</strong> — Limpia el HTML eliminando etiquetas y atributos peligrosos, permitiendo solo HTML seguro como <code>{'<b>'}</code> o <code>{'<em>'}</code>.</li>
            </ul>
          </div>
        </>
      ) : (
        <div>
          <h2>Ejemplos de código</h2>

          <div className="card">
            <h3>❌ Peligroso: dangerouslySetInnerHTML</h3>
            <pre><code>{`// NUNCA hagas esto con datos del usuario
function Comment({ text }) {
  return <div dangerouslySetInnerHTML={{ __html: text }} />
}

// Si text = "<img src=x onerror=alert(1)>"
// se ejecuta el script`}</code></pre>
          </div>

          <div className="card">
            <h3>✅ Seguro: JSX escaping (React por defecto)</h3>
            <pre><code>{`// React escapa automáticamente
function Comment({ text }) {
  return <div>{text}</div>
}

// "<img src=x onerror=alert(1)>" se muestra como texto`}</code></pre>
          </div>

          <div className="card">
            <h3>✅ Seguro: DOMPurify</h3>
            <pre><code>{`import DOMPurify from 'dompurify'

function RichComment({ html }) {
  const clean = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a']
  })
  return <div dangerouslySetInnerHTML={{ __html: clean }} />
}

// Elimina scripts, onerror, etc. Solo permite HTML seguro`}</code></pre>
          </div>

          <div className="card">
            <h3>✅ Seguro: sanitize-html</h3>
            <pre><code>{`import sanitizeHtml from 'sanitize-html'

function RichComment({ html }) {
  const clean = sanitizeHtml(html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img']),
    allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, img: ['src'] }
  })
  return <div dangerouslySetInnerHTML={{ __html: clean }} />
}`}</code></pre>
          </div>
        </div>
      )}
    </div>
  )
}
