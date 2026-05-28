import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <div className="home-page">
      <header className="hero">
        <h1>Bases de Datos con Prisma ORM</h1>
        <p className="hero-sub">
          Aprende a integrar bases de datos en tus aplicaciones React full-stack
          usando Prisma, el ORM moderno para TypeScript y JavaScript.
        </p>
      </header>

      <section className="concept-grid">
        <div className="concept-card">
          <h3>SQL vs NoSQL</h3>
          <p>
            <strong>SQL (PostgreSQL):</strong> Esquemas rígidos, relaciones, ACID, ideal para
            datos estructurados. <strong>NoSQL (MongoDB):</strong> Esquemas flexibles,
            escalabilidad horizontal, ideal para datos no estructurados o jerárquicos.
          </p>
          <div className="code-block">
            <code>
              {`// PostgreSQL - Esquema fijo
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL
);

// MongoDB - Documento flexible
{
  _id: ObjectId,
  email: "user@example.com",
  metadata: { any: "field" }
}`}
            </code>
          </div>
        </div>

        <div className="concept-card">
          <h3>ORM: Prisma &amp; Drizzle</h3>
          <p>
            Los ORMs (Object-Relational Mappers) abstraen la base de datos
            permitiéndote trabajar con objetos en lugar de SQL. Prisma ofrece
            tipo seguro, migraciones automáticas y un cliente generado. Drizzle
            es más ligero y cercano a SQL.
          </p>
          <div className="code-block">
            <code>
              {`// Prisma Schema
model User {
  id    Int    @id @default(autoincrement())
  email String @unique
  name  String
  posts Post[]
}

// Query con tipo seguro
const user = await prisma.user.findUnique({
  where: { email: "test@test.com" },
  include: { posts: true }
})`}
            </code>
          </div>
        </div>

        <div className="concept-card">
          <h3>Relaciones 1:1, 1:N, N:M</h3>
          <p>
            <strong>1:1</strong> — Un usuario tiene un perfil.{' '}
            <strong>1:N</strong> — Un usuario tiene muchas tareas.{' '}
            <strong>N:M</strong> — Un usuario puede estar en muchos proyectos
            y un proyecto tiene muchos usuarios (requiere tabla intermedia).
          </p>
          <div className="code-block">
            <code>
              {`// 1:N - Usuario → Tareas
model User {
  tasks Task[]
}
model Task {
  user   User @relation(fields: [userId], references: [id])
  userId Int
}

// N:M - Proyecto ↔ Usuarios
model Project {
  users ProjectUser[]
}
model ProjectUser {
  project   Project
  userId    Int
  projectId Int
}`}
            </code>
          </div>
        </div>

        <div className="concept-card">
          <h3>Migraciones y Seed</h3>
          <p>
            Las migraciones versionan los cambios en el esquema de la base de
            datos. Con Prisma, defines el schema y generas migraciones con
            <code> prisma migrate dev</code>. El seeding llena la base con
            datos de prueba.
          </p>
          <div className="code-block">
            <code>
              {`# Crear migración
npx prisma migrate dev --name add_tasks

# Aplicar migraciones en producción
npx prisma migrate deploy

# Sembrar datos
node prisma/seed.js

# Explorar con Prisma Studio
npx prisma studio`}
            </code>
          </div>
        </div>

        <div className="concept-card">
          <h3>CRUD con Prisma</h3>
          <p>
            Operaciones básicas: Create, Read, Update, Delete. Prisma genera
            automáticamente las funciones con tipo seguro basadas en tu schema.
          </p>
          <div className="code-block">
            <code>
              {`// CREATE
await prisma.task.create({ data: { title, userId, projectId } })

// READ (con filtros)
await prisma.task.findMany({
  where: { status: "TODO", priority: "HIGH" },
  include: { user: true }
})

// UPDATE
await prisma.task.update({
  where: { id: 1 },
  data: { status: "DONE" }
})

// DELETE
await prisma.task.delete({ where: { id: 1 } })`}
            </code>
          </div>
        </div>

        <div className="concept-card">
          <h3>Integración con Express</h3>
          <p>
            Prisma se integra naturalmente con Express para construir APIs REST.
            El patrón típico: ruta → controlador → Prisma query → respuesta JSON.
          </p>
          <div className="code-block">
            <code>
              {`// Express + Prisma
app.get('/api/tasks', async (req, res) => {
  const tasks = await prisma.task.findMany({
    where: { status: req.query.status },
    include: { user: true, project: true }
  })
  res.json(tasks)
})

app.post('/api/tasks', async (req, res) => {
  const task = await prisma.task.create({
    data: req.body
  })
  res.status(201).json(task)
})`}
            </code>
          </div>
        </div>
      </section>

      <section className="tech-stack">
        <h2>Tecnologías en este proyecto</h2>
        <div className="tech-list">
          <span>React 19</span>
          <span>Vite 6</span>
          <span>Express</span>
          <span>Prisma ORM</span>
          <span>SQLite</span>
          <span>Axios</span>
        </div>
      </section>

      <section className="cta-section">
        <h2>Explora el proyecto</h2>
        <div className="cta-links">
          <Link to="/tasks" className="btn btn-primary">Tablero de Tareas</Link>
          <Link to="/projects" className="btn btn-secondary">Proyectos</Link>
          <Link to="/users" className="btn btn-secondary">Usuarios</Link>
          <Link to="/api-docs" className="btn btn-secondary">API Docs</Link>
        </div>
      </section>
    </div>
  )
}
