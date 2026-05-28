import { useState } from 'react'
import { validateInput } from '../lib/security'

function simulateSQL(query) {
  const dangerous = query.toLowerCase().includes("'") || query.toLowerCase().includes("--") || query.toLowerCase().includes("1=1")
  const safePattern = /^SELECT\s+\*\s+FROM\s+\w+\s+WHERE\s+\w+\s*=\s*\?\s*$/i

  return {
    query,
    dangerous,
    safe: safePattern.test(query.trim()) || !dangerous,
  }
}

function simulateNoSQL(query) {
  const dangerous = query.includes('$ne') || query.includes('$gt') || query.includes('$regex') || query.includes('$where')
  return {
    query,
    dangerous,
    safe: !dangerous,
  }
}

const users = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
  { id: 3, name: 'Admin', email: 'admin@example.com' },
]

export default function InjectionPage() {
  const [sqlInput, setSqlInput] = useState('1')
  const [sqlResult, setSqlResult] = useState(null)
  const [noSqlInput, setNoSqlInput] = useState('alice')
  const [noSqlResult, setNoSqlResult] = useState(null)
  const [validationValue, setValidationValue] = useState('')
  const [validationErrors, setValidationErrors] = useState([])

  const runSQL = (e) => {
    e.preventDefault()
    const query = `SELECT * FROM users WHERE id = '${sqlInput}'`
    const analysis = simulateSQL(query)

    let userResult = null
    if (sqlInput.toLowerCase().includes("' or '1'='1") || sqlInput.includes("1=1") || sqlInput.includes("'--")) {
      userResult = users
    } else if (/^\d+$/.test(sqlInput)) {
      const id = parseInt(sqlInput)
      userResult = users.find(u => u.id === id) || null
    }

    setSqlResult({ query, ...analysis, userResult })
  }

  const runNoSQL = (e) => {
    e.preventDefault()
    const query = `db.users.find({ name: '${noSqlInput}' })`
    const analysis = simulateNoSQL(query)

    let userResult = null
    if (noSqlInput.includes('$ne') || noSqlInput.includes('$gt')) {
      userResult = users
    } else if (noSqlInput.includes('admin')) {
      userResult = users.find(u => u.name === 'Admin')
    } else if (noSqlInput.includes('alice')) {
      userResult = users.find(u => u.name === 'Alice')
    } else {
      userResult = null
    }

    setNoSqlResult({ query, ...analysis, userResult })
  }

  const runValidation = (e) => {
    e.preventDefault()
    const errors = validateInput(validationValue, {
      required: true,
      minLength: 3,
      maxLength: 50,
      pattern: /^[a-zA-Z0-9\s]+$/,
      patternMessage: 'Solo letras, números y espacios',
    })
    setValidationErrors(errors)
  }

  return (
    <div>
      <h1>🛡️ Inyección SQL y NoSQL</h1>
      <p>
        La inyección de código ocurre cuando datos no confiables se interpretan como parte de una
        consulta o comando. Es una de las vulnerabilidades más peligrosas (OWASP A03).
      </p>

      <div className="grid-2" style={{ marginTop: '1.5rem' }}>
        <div>
          <h2>🗄️ SQL Injection (simulado)</h2>
          <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
            Ingresa un ID de usuario. Luego intenta inyectar SQL.
          </p>
          <div className="card danger" style={{ marginBottom: '1rem' }}>
            <p style={{ fontSize: '0.85rem', color: '#f85149' }}>
              ⚠️ Esta es una simulación de solo lectura. No hay base de datos real.
            </p>
          </div>
          <form onSubmit={runSQL}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>ID de usuario:</label>
            <input
              value={sqlInput}
              onChange={e => setSqlInput(e.target.value)}
              placeholder="1"
            />
            <button type="submit">Ejecutar consulta simulada</button>
          </form>
          <p style={{ fontSize: '0.85rem', color: '#8b949e', marginTop: 8 }}>
            Prueba: <code>1</code>, <code>1' OR '1'='1</code>, <code>1'; DROP TABLE users;--</code>
          </p>

          {sqlResult && (
            <div style={{ marginTop: '1rem' }}>
              <div className="card">
                <div style={{ fontSize: '0.85rem', marginBottom: 8 }}>
                  <strong>Consulta:</strong>
                  <pre style={{ margin: '4px 0' }}><code>{sqlResult.query}</code></pre>
                </div>
                <div style={{ fontSize: '0.85rem', marginBottom: 8 }}>
                  <span className={sqlResult.danger ? 'badge danger' : 'badge success'}>
                    {sqlResult.danger ? '⚠️ INYECCIÓN DETECTADA' : '✅ Consulta segura'}
                  </span>
                  {sqlResult.danger && !sqlResult.safe && (
                    <span style={{ color: '#f85149', marginLeft: 8 }}>
                      — Posible SQL Injection: caracteres peligrosos detectados
                    </span>
                  )}
                </div>
                {sqlResult.userResult && (
                  <div>
                    <strong style={{ fontSize: '0.85rem' }}>Resultado:</strong>
                    <pre style={{ marginTop: 4 }}><code>{JSON.stringify(sqlResult.userResult, null, 2)}</code></pre>
                    {sqlResult.userResult.length > 1 && (
                      <p style={{ color: '#f85149', fontSize: '0.85rem', marginTop: 8 }}>
                        ⚠️ La inyección devolvió TODOS los usuarios. En un ataque real, el atacante
                        obtendría datos no autorizados.
                      </p>
                    )}
                  </div>
                )}
                {!sqlResult.userResult && (
                  <p style={{ color: '#8b949e', fontSize: '0.85rem' }}>No se encontraron resultados.</p>
                )}
              </div>
            </div>
          )}

          <div className="card success" style={{ marginTop: '1rem' }}>
            <h3>✅ Prevención SQL Injection</h3>
            <pre><code>{`// ❌ PELIGROSO (concatenación)
const query = \`SELECT * FROM users
  WHERE id = '\${input}'\`

// ✅ SEGURO (parameterized query)
const query = 'SELECT * FROM users WHERE id = ?'
db.execute(query, [input])

// ✅ ORM (Prisma, TypeORM, Sequelize)
await prisma.user.findUnique({
  where: { id: input }
})`}</code></pre>
          </div>
        </div>

        <div>
          <h2>🍃 NoSQL Injection (simulado)</h2>
          <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
            MongoDB también es vulnerable si se concatenan strings.
          </p>
          <form onSubmit={runNoSQL}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>Nombre de usuario:</label>
            <input
              value={noSqlInput}
              onChange={e => setNoSqlInput(e.target.value)}
              placeholder="alice"
            />
            <button type="submit">Ejecutar consulta simulada</button>
          </form>
          <p style={{ fontSize: '0.85rem', color: '#8b949e', marginTop: 8 }}>
            Prueba: <code>alice</code>, <code>{'{"$ne": ""}'}</code>, <code>{'{"$gt": ""}'}</code>
          </p>

          {noSqlResult && (
            <div style={{ marginTop: '1rem' }}>
              <div className="card">
                <div style={{ fontSize: '0.85rem', marginBottom: 8 }}>
                  <strong>Consulta:</strong>
                  <pre style={{ margin: '4px 0' }}><code>{noSqlResult.query}</code></pre>
                </div>
                <div style={{ fontSize: '0.85rem', marginBottom: 8 }}>
                  <span className={noSqlResult.danger ? 'badge danger' : 'badge success'}>
                    {noSqlResult.danger ? '⚠️ INYECCIÓN DETECTADA' : '✅ Consulta segura'}
                  </span>
                </div>
                {noSqlResult.userResult && (
                  <div>
                    <strong style={{ fontSize: '0.85rem' }}>Resultado:</strong>
                    <pre style={{ marginTop: 4 }}>
                      <code>{JSON.stringify(noSqlResult.userResult, null, 2)}</code>
                    </pre>
                  </div>
                )}
                {!noSqlResult.userResult && (
                  <p style={{ color: '#8b949e', fontSize: '0.85rem' }}>No se encontraron resultados.</p>
                )}
              </div>
            </div>
          )}

          <div className="card success" style={{ marginTop: '1rem' }}>
            <h3>✅ Prevención NoSQL Injection</h3>
            <pre><code>{`// ❌ PELIGROSO (string concat)
db.users.find("name: '" + input + "'")

// ✅ SEGURO (object parameter)
db.users.find({ name: input })

// ✅ Con validación de tipo
if (typeof input !== 'string') {
  throw new Error('Invalid input')
}
db.users.find({ name: input })`}</code></pre>
          </div>
        </div>
      </div>

      <section style={{ marginTop: '1.5rem' }}>
        <h2>✅ Validación de inputs</h2>
        <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
          Siempre valida y sanitiza los inputs del usuario, tanto en frontend como en backend.
          La validación del frontend es para UX, la del backend es para seguridad.
        </p>
        <div className="card">
          <form onSubmit={runValidation}>
            <label style={{ display: 'block', marginBottom: 6, fontWeight: 600 }}>
              Prueba de validación (solo letras, números y espacios, 3-50 caracteres):
            </label>
            <input
              value={validationValue}
              onChange={e => setValidationValue(e.target.value)}
              placeholder="Ej: Juan Pérez"
            />
            <button type="submit">Validar</button>
          </form>
          {validationErrors.length > 0 && (
            <div style={{ marginTop: 8 }}>
              {validationErrors.map((err, i) => (
                <div key={i} className="error-text">❌ {err}</div>
              ))}
            </div>
          )}
          {validationErrors.length === 0 && validationValue && (
            <div className="success-text" style={{ marginTop: 8 }}>✅ Input válido</div>
          )}
        </div>

        <div className="card">
          <h3>📋 Reglas de validación comunes</h3>
          <pre><code>{`// Validación de email
const isValidEmail = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/

// Prevenir XSS (escapar HTML)
const stripHTML = (input) =>
  input.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;',
    '>': '&gt;', '"': '&quot;',
    "'": '&#x27;'
  }[c]))

// Validar que no contiene SQL
const hasSQL = (input) =>
  /('|--|\\bOR\\b|\\bDROP\\b|\\bUNION\\b|\\bEXEC\\b)/i.test(input)

// Sanitizar con DOMPurify (para HTML permitido)
import DOMPurify from 'dompurify'
const clean = DOMPurify.sanitize(input)`}</code></pre>
        </div>
      </section>

      <section style={{ marginTop: '1.5rem' }}>
        <h2>🔑 Principios clave contra inyección</h2>
        <div className="grid-3">
          <div className="card success">
            <h3>Parameterized Queries</h3>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              Nunca concatenes strings en consultas SQL/NoSQL. Usa parámetros o placeholders (?).
              La base de datos los trata como datos, no como código.
            </p>
          </div>
          <div className="card success">
            <h3>ORM/ODM</h3>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              Usa Prisma, TypeORM, Sequelize o Mongoose. Los ORMs manejan la sanitización
              automáticamente. Pero cuidado con raw queries.
            </p>
          </div>
          <div className="card success">
            <h3>Principio de mínimo privilegio</h3>
            <p style={{ fontSize: '0.85rem', color: '#8b949e' }}>
              La base de datos usada por la app debe tener permisos mínimos.
              Nunca uses root o admin. Solo SELECT, INSERT, UPDATE, DELETE necesarios.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
