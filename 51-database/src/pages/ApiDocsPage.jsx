import { useState, useEffect } from 'react'
import api from '../lib/api'

const schemaModel = {
  User: {
    fields: [
      { name: 'id', type: 'Int', meta: '@id @default(autoincrement())' },
      { name: 'name', type: 'String', meta: '' },
      { name: 'email', type: 'String', meta: '@unique' },
      { name: 'role', type: 'String', meta: '@default("USER") — USER | ADMIN' },
      { name: 'createdAt', type: 'DateTime', meta: '@default(now())' },
      { name: 'updatedAt', type: 'DateTime', meta: '@updatedAt' },
    ],
    relations: ['tasks Task[]', 'projects Project[]'],
  },
  Project: {
    fields: [
      { name: 'id', type: 'Int', meta: '@id @default(autoincrement())' },
      { name: 'name', type: 'String', meta: '' },
      { name: 'description', type: 'String', meta: '' },
      { name: 'createdAt', type: 'DateTime', meta: '@default(now())' },
      { name: 'updatedAt', type: 'DateTime', meta: '@updatedAt' },
      { name: 'userId', type: 'Int', meta: '(FK → User)' },
    ],
    relations: ['user User @relation', 'tasks Task[]'],
  },
  Task: {
    fields: [
      { name: 'id', type: 'Int', meta: '@id @default(autoincrement())' },
      { name: 'title', type: 'String', meta: '' },
      { name: 'description', type: 'String', meta: '@default("")' },
      { name: 'status', type: 'String', meta: '@default("TODO") — TODO | IN_PROGRESS | DONE' },
      { name: 'priority', type: 'String', meta: '@default("MEDIUM") — LOW | MEDIUM | HIGH | URGENT' },
      { name: 'dueDate', type: 'DateTime?', meta: '(opcional)' },
      { name: 'createdAt', type: 'DateTime', meta: '@default(now())' },
      { name: 'updatedAt', type: 'DateTime', meta: '@updatedAt' },
      { name: 'userId', type: 'Int', meta: '(FK → User)' },
      { name: 'projectId', type: 'Int', meta: '(FK → Project)' },
    ],
    relations: ['user User @relation', 'project Project @relation'],
  },
}

const endpoints = [
  {
    method: 'GET', path: '/api/users', desc: 'Listar todos los usuarios con conteo de tareas y proyectos.',
    example: 'fetch("/api/users")',
    response: '[{ id, name, email, role, _count: { tasks, projects } }]',
  },
  {
    method: 'GET', path: '/api/users/:id', desc: 'Obtener un usuario con sus proyectos y tareas.',
    example: 'fetch("/api/users/1")',
    response: '{ id, name, email, role, projects: [...], tasks: [...] }',
  },
  {
    method: 'GET', path: '/api/projects', desc: 'Listar proyectos con usuario asignado y conteo de tareas.',
    example: 'fetch("/api/projects")',
    response: '[{ id, name, description, user: { id, name }, _count: { tasks } }]',
  },
  {
    method: 'POST', path: '/api/projects', desc: 'Crear un nuevo proyecto.',
    example: 'fetch("/api/projects", { method: "POST", body: JSON.stringify({ name, description, userId }) })',
    response: '{ id, name, description, userId, user, _count: { tasks } }',
  },
  {
    method: 'GET', path: '/api/tasks', desc: 'Listar tareas. Filtros: ?status=TODO&priority=HIGH&userId=1',
    example: 'fetch("/api/tasks?status=TODO")',
    response: '[{ id, title, status, priority, user: {...}, project: {...} }]',
  },
  {
    method: 'POST', path: '/api/tasks', desc: 'Crear una nueva tarea.',
    example: 'fetch("/api/tasks", { method: "POST", body: JSON.stringify({ title, userId, projectId, priority, status }) })',
    response: '{ id, title, status, priority, user: {...}, project: {...} }',
  },
  {
    method: 'PATCH', path: '/api/tasks/:id', desc: 'Actualizar parcialmente una tarea.',
    example: 'fetch("/api/tasks/1", { method: "PATCH", body: JSON.stringify({ status: "DONE" }) })',
    response: '{ id, title, status, ... }',
  },
  {
    method: 'DELETE', path: '/api/tasks/:id', desc: 'Eliminar una tarea.',
    example: 'fetch("/api/tasks/1", { method: "DELETE" })',
    response: '204 No Content',
  },
]

const methodColors = {
  GET: '#2ecc71',
  POST: '#3498db',
  PATCH: '#f39c12',
  DELETE: '#e74c3c',
}

export default function ApiDocsPage() {
  const [apiData, setApiData] = useState({ users: null, projects: null, tasks: null })

  useEffect(() => {
    Promise.all([
      api.get('/users').catch(() => null),
      api.get('/projects').catch(() => null),
      api.get('/tasks').catch(() => null),
    ]).then(([u, p, t]) => {
      setApiData({ users: u?.data, projects: p?.data, tasks: t?.data })
    })
  }, [])

  return (
    <div className="api-docs-page">
      <div className="page-header">
        <h2>Documentación de la API</h2>
        <p className="hero-sub">
          Generada automáticamente desde el esquema de Prisma y los endpoints del servidor.
        </p>
      </div>

      <section className="docs-section">
        <h3>Modelo de Datos (Prisma Schema)</h3>
        <div className="schema-grid">
          {Object.entries(schemaModel).map(([name, model]) => (
            <div key={name} className="schema-card">
              <h4>{name}</h4>
              <table className="schema-table">
                <thead>
                  <tr><th>Campo</th><th>Tipo</th><th>Meta</th></tr>
                </thead>
                <tbody>
                  {model.fields.map((f) => (
                    <tr key={f.name}>
                      <td><code>{f.name}</code></td>
                      <td>{f.type}</td>
                      <td className="meta">{f.meta}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="relations">
                <strong>Relaciones:</strong>
                <ul>
                  {model.relations.map((r, i) => (
                    <li key={i}><code>{r}</code></li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h3>Diagrama de Relaciones</h3>
        <div className="relation-diagram">
          <pre>{`
┌─────────────┐       ┌──────────────┐       ┌─────────────┐
│    User     │       │   Project    │       │    Task     │
├─────────────┤       ├──────────────┤       ├─────────────┤
│ id          │──┐    │ id           │──┐    │ id          │
│ name        │  │    │ name         │  │    │ title       │
│ email       │  │    │ description  │  │    │ description │
│ role        │  │    │ userId ──────┘──┼───▶│ userId      │
│ createdAt   │  │    │ createdAt    │  │    │ projectId ──┘
│ updatedAt   │  │    │ updatedAt    │  │    │ status      │
│             │  │    │              │  │    │ priority    │
│ projects ───┘  │    │ tasks ───────┘  │    │ dueDate     │
│ tasks ────────┼──┴────────────────────┘    │ createdAt   │
└─────────────┘                              │ updatedAt   │
 1:N User→Project                            └─────────────┘
 1:N User→Task                               1:N Project→Task
          `}</pre>
        </div>
      </section>

      <section className="docs-section">
        <h3>Endpoints REST</h3>
        <div className="endpoints-list">
          {endpoints.map((ep, i) => (
            <div key={i} className="endpoint-card">
              <div className="endpoint-header">
                <span className="http-method" style={{ backgroundColor: methodColors[ep.method] }}>
                  {ep.method}
                </span>
                <code className="endpoint-path">{ep.path}</code>
              </div>
              <p className="endpoint-desc">{ep.desc}</p>
              <div className="endpoint-example">
                <strong>Ejemplo:</strong>
                <pre><code>{ep.example}</code></pre>
              </div>
              <div className="endpoint-response">
                <strong>Respuesta:</strong>
                <pre><code>{ep.response}</code></pre>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h3>Datos Actuales en la API</h3>
        {apiData.users && (
          <div className="live-data">
            <p><strong>Usuarios:</strong> {apiData.users.length} registros</p>
            <p><strong>Proyectos:</strong> {apiData.projects?.length || 0} registros</p>
            <p><strong>Tareas:</strong> {apiData.tasks?.length || 0} registros</p>
          </div>
        )}
        {!apiData.users && <p className="empty">Conecta al servidor para ver datos en vivo.</p>}
      </section>
    </div>
  )
}
