# 51 - Acceso a Bases de Datos con Prisma / Drizzle

Módulo completo sobre integración de bases de datos en aplicaciones React full-stack empresariales. Cubre desde los fundamentos de bases de datos relacionales hasta la implementación de un gestor de tareas completo con Express + Prisma + SQLite.

---

## Índice

1. [¿Por qué un desarrollador React necesita entender bases de datos?](#1-por-qué-un-desarrollador-react-necesita-entender-bases-de-datos)
2. [SQL vs NoSQL: PostgreSQL vs MongoDB](#2-sql-vs-nosql-postgresql-vs-mongodb)
3. [ORM: Prisma y Drizzle](#3-orm-prisma-y-drizzle)
4. [Diseño de Esquemas de Base de Datos](#4-diseño-de-esquemas-de-base-de-datos)
5. [Migraciones](#5-migraciones)
6. [Operaciones CRUD con Prisma](#6-operaciones-crud-con-prisma)
7. [Relaciones en Prisma: 1:1, 1:N, N:M](#7-relaciones-en-prisma-11-1n-nm)
8. [Connection Pooling, Transacciones y Raw Queries](#8-connection-pooling-transacciones-y-raw-queries)
9. [Seeding de Datos para Desarrollo](#9-seeding-de-datos-para-desarrollo)
10. [Integración con Express y Next.js](#10-integración-con-express-y-nextjs)
11. [Proyecto: Gestor de Tareas Full-Stack](#11-proyecto-gestor-de-tareas-full-stack)
12. [Ejercicios Prácticos](#12-ejercicios-prácticos)
13. [Cómo Ejecutar este Proyecto](#13-cómo-ejecutar-este-proyecto)

---

## 1. ¿Por qué un desarrollador React necesita entender bases de datos?

React es una librería del lado del cliente, pero las aplicaciones modernas rara vez son estáticas. Casi todas necesitan:

- **Persistencia de datos**: Guardar usuarios, tareas, productos, transacciones.
- **Autenticación y autorización**: Validar credenciales contra una base de datos.
- **Estado compartido**: Múltiples usuarios accediendo y modificando los mismos datos.
- **Búsqueda y filtrado**: Consultar datos con criterios complejos.
- **Escalabilidad**: Manejar miles o millones de registros.

Un desarrollador React full-stack debe ser capaz de:

- Diseñar el modelo de datos de su aplicación.
- Elegir la base de datos adecuada (SQL vs NoSQL).
- Escribir consultas eficientes.
- Migrar el esquema a medida que la aplicación evoluciona.
- Integrar la base de datos con el backend (Express, Next.js API routes).

**Ejemplo**: Una aplicación de tareas sin base de datos pierde todo al recargar la página. Con Prisma y SQLite, los datos persisten localmente sin necesidad de configurar un servidor de base de datos externo.

---

## 2. SQL vs NoSQL: PostgreSQL vs MongoDB

### Bases de Datos SQL (Relacionales)

| Característica | PostgreSQL | MySQL | SQLite |
|---|---|---|---|
| Tipo | Relacional | Relacional | Relacional (embebida) |
| Esquema | Fijo (tablas, columnas, tipos) | Fijo | Fijo |
| ACID | Completo | Completo | Completo |
| Escalabilidad | Vertical y horizontal (replicación) | Vertical y horizontal | Un solo archivo |
| Ideal para | Datos estructurados, transacciones, relaciones complejas | Web apps, CMS | Prototipos, desarrollo local, apps móviles |

**Ventajas de SQL:**

- Esquema estricto: los datos siempre son consistentes.
- Relaciones: JOINs entre tablas para consultas complejas.
- ACID: transacciones atómicas, consistentes, aisladas y duraderas.
- Madurez: décadas de optimización, herramientas maduras.

### Bases de Datos NoSQL

| Característica | MongoDB | Firestore | Redis |
|---|---|---|---|
| Tipo | Documentos (JSON) | Documentos | Clave-valor |
| Esquema | Flexible (cada documento puede tener campos distintos) | Flexible | Sin esquema |
| ACID | No por defecto (sí en transacciones) | Limitado | No |
| Escalabilidad | Horizontal nativa | Horizontal | Horizontal |
| Ideal para | Datos no estructurados, escalabilidad horizontal, prototipos rápidos | Tiempo real, móvil | Caché, sesiones, colas |

**Ventajas de NoSQL:**

- Esquema flexible: ideal para datos que cambian frecuentemente.
- Escalabilidad horizontal: particionado nativo (sharding).
- Velocidad: operaciones simples muy rápidas.
- Adecuado para datos jerárquicos o anidados.

### ¿Cuándo usar cada uno?

| Escenario | Recomendación |
|---|---|
| App financiera, contable | PostgreSQL (ACID, transacciones) |
| Red social, blog | PostgreSQL (relaciones: usuarios, posts, comentarios) |
| Catálogo de productos con campos variables | MongoDB (esquema flexible) |
| Sistema de tiempo real, chat | MongoDB o Firestore |
| Prototipo rápido, app local | SQLite (sin servidor) |
| Caché de sesiones | Redis |

### Ejemplo comparativo

**SQL (PostgreSQL con Prisma):**

```prisma
model User {
  id    Int    @id @default(autoincrement())
  name  String
  email String @unique
  posts Post[]
}

model Post {
  id      Int    @id @default(autoincrement())
  title   String
  content String
  userId  Int
  user    User   @relation(fields: [userId], references: [id])
}
```

**NoSQL (MongoDB):**

```javascript
// Colección: users
{
  _id: ObjectId,
  name: "Alice",
  email: "alice@example.com",
  posts: [
    { title: "Post 1", content: "..." },
    { title: "Post 2", content: "..." }
  ]
}
```

---

## 3. ORM: Prisma y Drizzle

Un ORM (Object-Relational Mapper) es una capa de abstracción que permite interactuar con la base de datos usando objetos y métodos en lugar de escribir SQL directamente.

### ¿Por qué usar un ORM?

| Beneficio | Descripción |
|---|---|
| **Type safety** | El compilador detecta errores en las consultas antes de ejecutarlas |
| **Productividad** | Menos código boilerplate, APIs intuitivas |
| **Portabilidad** | Cambiar de base de datos (SQLite → PostgreSQL) sin reescribir consultas |
| **Migraciones** | Versionado automático del esquema |
| **Prevención de SQL injection** | Las consultas parametrizadas son la norma |
| **Autocompletado** | IDE con sugerencias sobre modelos y campos |

### Prisma

Prisma es el ORM más popular en el ecosistema JavaScript/TypeScript. Se compone de tres herramientas:

1. **Prisma Schema**: Archivo declarativo donde defines tus modelos.
2. **Prisma Client**: Cliente generado automáticamente con tipo seguro.
3. **Prisma Migrate**: Sistema de migraciones.

```prisma
// schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

model User {
  id    Int    @id @default(autoincrement())
  email String @unique
  name  String
  tasks Task[]
}

model Task {
  id     Int    @id @default(autoincrement())
  title  String
  status String @default("TODO")
  userId Int
  user   User   @relation(fields: [userId], references: [id])
}
```

```javascript
// Uso del Prisma Client
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

// Tipo seguro: el IDE sabe que "title" existe y es string
const task = await prisma.task.create({
  data: { title: "Mi tarea", userId: 1 }
})
```

### Drizzle ORM

Drizzle es una alternativa más ligera y cercana a SQL. En lugar de un schema declarativo, defines tablas con funciones y escribes queries que se parecen más a SQL.

```typescript
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').unique().notNull(),
})

// Queries estilo SQL
const result = await db.select().from(users).where(eq(users.email, email))
```

### Comparativa Prisma vs Drizzle

| Aspecto | Prisma | Drizzle |
|---|---|---|
| Enfoque | Declarativo (schema → cliente) | Cercano a SQL |
| Type safety | Excelente | Excelente |
| Curva de aprendizaje | Baja-moderada | Moderada (requiere saber SQL) |
| Migraciones | Automáticas (prisma migrate) | Manuales o con drizzle-kit |
| Tamaño | Pesado (~30MB) | Ligero (~5MB) |
| Rendimiento | Bueno | Excelente (menos overhead) |
| Documentación | Excelente | Buena |
| Comunidad | Muy grande | Creciendo rápidamente |
| Ideal para | Proyectos nuevos, equipos grandes | Proyectos que requieren control fino del SQL |

---

## 4. Diseño de Esquemas de Base de Datos

### Tablas

Una tabla representa una entidad del dominio (Usuario, Tarea, Proyecto). Cada fila es una instancia de esa entidad.

```prisma
model User {
  id    Int    @id @default(autoincrement())
  name  String
  email String @unique
}
```

### Columnas y Tipos de Datos

Cada columna tiene un nombre, un tipo y opcionalmente:

- **Valor por defecto**: `@default("USER")`
- **Único**: `@unique`
- **Obligatorio vs opcional**: `String` vs `String?`
- **Autoincremento**: `@default(autoincrement())`

```prisma
model Task {
  id          Int       @id @default(autoincrement())
  title       String
  description String    @default("")
  status      String    @default("TODO")
  priority    String    @default("MEDIUM")
  dueDate     DateTime?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}
```

### Índices

Los índices aceleran las consultas que filtran por columnas específicas. En Prisma se definen con `@@index`:

```prisma
model Task {
  id        Int    @id @default(autoincrement())
  status    String
  priority  String
  userId    Int

  @@index([status, priority])
  @@index([userId])
}
```

Sin índice, una consulta como `WHERE status = 'TODO'` hace un **full table scan** (lee todas las filas). Con índice, busca directamente.

### Llaves Primarias y Foráneas

- **Primary Key**: Identifica únicamente cada fila (`@id`).
- **Foreign Key**: Referencia a la primary key de otra tabla.

```prisma
model Task {
  id        Int    @id @default(autoincrement())  // PK
  userId    Int                                   // FK
  projectId Int                                   // FK
  user      User   @relation(fields: [userId], references: [id])
  project   Project @relation(fields: [projectId], references: [id])
}
```

### Buenas Prácticas

1. **Nombres en singular**: `User`, no `Users` (Prisma genera la tabla en plural automáticamente).
2. **Convención de nombres**: `camelCase` para modelos y campos.
3. **Campos de auditoría**: Siempre incluir `createdAt` y `updatedAt`.
4. **LLaves foráneas explícitas**: Definir tanto el campo `userId` como la relación `@relation`.
5. **Enums como strings**: En SQLite no hay enums nativos, se usa `String` con validación en la app.
6. **Defaults sensatos**: Usar `@default` para evitar valores nulos inesperados.

---

## 5. Migraciones

Las migraciones son el mecanismo para versionar y aplicar cambios al esquema de la base de datos.

### Flujo de trabajo con Prisma Migrate

```bash
# 1. Crear una migración después de modificar schema.prisma
npx prisma migrate dev --name add_task_priority

# 2. Revisar el SQL generado (prisma/migrations/.../migration.sql)
# 3. Aplicar migraciones en producción
npx prisma migrate deploy

# 4. Resetear la base de datos (entorno de desarrollo)
npx prisma migrate reset
```

### Sin migraciones (prototipado rápido)

```bash
# Sincroniza el schema directamente (sin crear archivos de migración)
npx prisma db push
```

### ¿Qué contiene una migración?

```sql
-- CreateTable
CREATE TABLE "Task" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "title" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'TODO',
    "priority" TEXT NOT NULL DEFAULT 'MEDIUM',
    "userId" INTEGER NOT NULL,
    CONSTRAINT "Task_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
```

### Rolling Back

```bash
# Revertir la última migración
npx prisma migrate dev --name rollback_temp
```

O bien, usar `prisma migrate reset` para reiniciar completamente.

### Estrategia para equipos

1. Cada developer modifica `schema.prisma`.
2. Ejecuta `prisma migrate dev --name descripcion`.
3. Sube el código y la migración generada al repositorio.
4. Otros developers ejecutan `prisma migrate dev` para aplicar migraciones pendientes.
5. En CI/CD se usa `prisma migrate deploy`.

---

## 6. Operaciones CRUD con Prisma

### CREATE

```javascript
// Crear un usuario
const user = await prisma.user.create({
  data: {
    name: 'Alice García',
    email: 'alice@example.com',
    role: 'USER',
  },
})

// Crear una tarea conectada a un usuario y proyecto
const task = await prisma.task.create({
  data: {
    title: 'Implementar login',
    status: 'TODO',
    priority: 'HIGH',
    userId: 1,
    projectId: 1,
  },
  include: {
    user: { select: { name: true } },
    project: { select: { name: true } },
  },
})
```

### READ

```javascript
// Obtener todos
const tasks = await prisma.task.findMany()

// Con filtros
const highPriorityTasks = await prisma.task.findMany({
  where: {
    status: 'TODO',
    priority: 'HIGH',
  },
  orderBy: { createdAt: 'desc' },
  take: 10,
})

// Incluir relaciones
const tasksWithUsers = await prisma.task.findMany({
  include: {
    user: true,
    project: true,
  },
})

// Obtener uno por ID
const task = await prisma.task.findUnique({
  where: { id: 1 },
  include: { user: true },
})

// Contar registros
const count = await prisma.task.count({
  where: { status: 'DONE' },
})

// Paginación
const page = await prisma.task.findMany({
  skip: 0,
  take: 20,
  orderBy: { createdAt: 'desc' },
})
```

### UPDATE

```javascript
// Actualización parcial
const updated = await prisma.task.update({
  where: { id: 1 },
  data: {
    status: 'DONE',
  },
})

// Actualización múltiple
const result = await prisma.task.updateMany({
  where: { status: 'TODO', priority: 'LOW' },
  data: { priority: 'MEDIUM' },
})
```

### DELETE

```javascript
// Eliminar uno
await prisma.task.delete({
  where: { id: 1 },
})

// Eliminar múltiples
await prisma.task.deleteMany({
  where: { status: 'DONE' },
})
```

---

## 7. Relaciones en Prisma: 1:1, 1:N, N:M

### Relación 1:1 (uno a uno)

Un usuario tiene un perfil. Un perfil pertenece a un usuario.

```prisma
model User {
  id      Int      @id @default(autoincrement())
  profile Profile?
}

model Profile {
  id     Int  @id @default(autoincrement())
  bio    String
  userId Int  @unique
  user   User @relation(fields: [userId], references: [id])
}
```

Nota: `@unique` en `userId` garantiza la cardinalidad 1:1.

### Relación 1:N (uno a muchos)

Un usuario tiene muchas tareas. Una tarea pertenece a un usuario.

```prisma
model User {
  id    Int    @id @default(autoincrement())
  name  String
  tasks Task[]
}

model Task {
  id     Int  @id @default(autoincrement())
  title  String
  userId Int
  user   User @relation(fields: [userId], references: [id])
}
```

### Relación N:M (muchos a muchos)

Un usuario puede estar en muchos proyectos. Un proyecto tiene muchos usuarios. Se requiere una tabla intermedia.

```prisma
model User {
  id             Int              @id @default(autoincrement())
  name           String
  projectMembers ProjectMember[]
}

model Project {
  id             Int              @id @default(autoincrement())
  name           String
  projectMembers ProjectMember[]
}

model ProjectMember {
  userId    Int
  projectId Int
  role      String @default("MEMBER")
  user      User   @relation(fields: [userId], references: [id])
  project   Project @relation(fields: [projectId], references: [id])

  @@id([userId, projectId])
}
```

### Relaciones implícitas vs explícitas

Prisma también soporta relaciones N:M implícitas (sin modelo intermedio):

```prisma
model User {
  id       Int       @id @default(autoincrement())
  projects Project[]
}

model Project {
  id      Int    @id @default(autoincrement())
  users   User[]
}
```

Pero las explícitas son preferibles cuando necesitas almacenar metadata en la relación (como `role`).

### Cargar relaciones

```javascript
// Cargar todas las relaciones de un nivel
const task = await prisma.task.findUnique({
  where: { id: 1 },
  include: {
    user: true,
    project: true,
  },
})

// Cargar relaciones anidadas
const user = await prisma.user.findUnique({
  where: { id: 1 },
  include: {
    projects: {
      include: {
        tasks: true,
      },
    },
  },
})

// Seleccionar campos específicos de relaciones
const task = await prisma.task.findUnique({
  where: { id: 1 },
  include: {
    user: {
      select: { id: true, name: true },
    },
  },
})
```

---

## 8. Connection Pooling, Transacciones y Raw Queries

### Connection Pooling

En producción, abrir una conexión por cada request es ineficiente. El connection pool mantiene un conjunto de conexiones reutilizables.

```javascript
// Prisma maneja el pooling automáticamente en PostgreSQL
const prisma = new PrismaClient({
  log: ['query'],
  // En producción:
  // datasource: { url: process.env.DATABASE_URL }
})

// Para serverless (Vercel, Netlify):
// Usar @prisma/accelerate o conexiones directas con límite
```

**Buenas prácticas:**
- Usar una sola instancia de `PrismaClient` (singleton).
- No crear instancias en cada request (caliente).
- En desarrollo local, SQLite no necesita pooling.

```javascript
// lib/prisma.js - Singleton
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis
const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma
```

### Transacciones

Una transacción agrupa varias operaciones que se ejecutan como una unidad atómica: todas se completan o ninguna se aplica.

```javascript
// Transacción interactiva (recomendada)
const result = await prisma.$transaction(async (tx) => {
  // tx es un PrismaClient aislado para esta transacción
  const user = await tx.user.create({
    data: { name: 'Alice', email: 'alice@example.com' },
  })

  const project = await tx.project.create({
    data: {
      name: 'Proyecto de Alice',
      userId: user.id,
    },
  })

  const task = await tx.task.create({
    data: {
      title: 'Tarea inicial',
      userId: user.id,
      projectId: project.id,
    },
  })

  return { user, project, task }
})

// Si algo falla, todo se revierte (rollback)
```

**Casos de uso:**
- Registro de usuario + creación de perfil + proyecto inicial.
- Transferencia bancaria (débito + crédito).
- Pedido de ecommerce (crear pedido + descontar stock).

### Raw Queries

Cuando necesitas consultas SQL nativas por rendimiento o funcionalidad no soportada por Prisma:

```javascript
// Consulta SQL directa
const users = await prisma.$queryRaw`
  SELECT u.*, COUNT(t.id) as task_count
  FROM User u
  LEFT JOIN Task t ON t.userId = u.id
  GROUP BY u.id
  ORDER BY task_count DESC
`

// Ejecutar comandos SQL
await prisma.$executeRaw`
  UPDATE Task SET priority = 'LOW'
  WHERE dueDate IS NULL AND status = 'TODO'
`
```

**Advertencia**: Siempre usar template literals (`` ` ``) para prevenir SQL injection. Nunca concatenar strings.

---

## 9. Seeding de Datos para Desarrollo

El seeding crea datos de prueba para trabajar durante el desarrollo.

```javascript
// prisma/seed.js
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Crear usuarios
  const admin = await prisma.user.create({
    data: { name: 'Admin', email: 'admin@example.com', role: 'ADMIN' },
  })

  const alice = await prisma.user.create({
    data: { name: 'Alice', email: 'alice@example.com', role: 'USER' },
  })

  // Crear proyectos y tareas para cada usuario
  for (const user of [admin, alice]) {
    const project = await prisma.project.create({
      data: {
        name: `Proyecto de ${user.name}`,
        description: 'Proyecto de demostración',
        userId: user.id,
      },
    })

    await prisma.task.create({
      data: {
        title: 'Tarea de ejemplo',
        status: 'TODO',
        priority: 'MEDIUM',
        userId: user.id,
        projectId: project.id,
      },
    })
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
```

```bash
# Ejecutar seed
node prisma/seed.js

# Configuración en package.json
"prisma": {
  "seed": "node prisma/seed.js"
}

# Luego se ejecuta con:
npx prisma db seed
```

**Buenas prácticas:**
- Hacer el seed idempotente (se puede ejecutar múltiples veces).
- Usar `deleteMany()` al inicio para reiniciar datos.
- Incluir variedad de estados y prioridades.
- Considerar usar `faker` para datos realistas.

---

## 10. Integración con Express y Next.js

### Express + Prisma

```javascript
import express from 'express'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()

app.use(express.json())

// GET con filtros
app.get('/api/tasks', async (req, res) => {
  const where = {}
  if (req.query.status) where.status = req.query.status
  if (req.query.priority) where.priority = req.query.priority
  if (req.query.userId) where.userId = Number(req.query.userId)

  const tasks = await prisma.task.findMany({
    where,
    include: {
      user: { select: { id: true, name: true } },
      project: { select: { id: true, name: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  res.json(tasks)
})

// POST
app.post('/api/tasks', async (req, res) => {
  const { title, description, status, priority, userId, projectId } = req.body

  const task = await prisma.task.create({
    data: { title, description, status, priority, userId, projectId },
    include: { user: true, project: true },
  })

  res.status(201).json(task)
})

// Middleware de error
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: err.message })
})

app.listen(3001)
```

### Next.js API Routes + Prisma

```javascript
// pages/api/tasks.js
import prisma from '../../lib/prisma'

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const tasks = await prisma.task.findMany({
      include: { user: true, project: true },
    })
    return res.json(tasks)
  }

  if (req.method === 'POST') {
    const task = await prisma.task.create({
      data: req.body,
      include: { user: true, project: true },
    })
    return res.status(201).json(task)
  }

  res.status(405).json({ error: 'Method not allowed' })
}
```

### App Router (Next.js 13+)

```javascript
// app/api/tasks/route.js
import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status')

  const tasks = await prisma.task.findMany({
    where: status ? { status } : undefined,
    include: { user: true, project: true },
  })

  return NextResponse.json(tasks)
}

export async function POST(request) {
  const body = await request.json()
  const task = await prisma.task.create({
    data: body,
    include: { user: true, project: true },
  })

  return NextResponse.json(task, { status: 201 })
}
```

### Vite Proxy (este proyecto)

```javascript
// vite.config.js
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
})
```

---

## 11. Proyecto: Gestor de Tareas Full-Stack

### Descripción

Aplicación completa para gestionar tareas con un tablero Kanban, proyectos y usuarios. Usa:

- **Frontend**: React 19 + Vite + React Router
- **Backend**: Express + Prisma + SQLite (sin base de datos externa)
- **ORM**: Prisma con SQLite (archivo local `prisma/dev.db`)

### Arquitectura

```
┌─────────────┐      ┌──────────────┐      ┌──────────────┐
│   React     │ ───> │   Express    │ ───> │   SQLite     │
│   (Vite)    │ <─── │   (API)      │ <─── │   (Prisma)   │
└─────────────┘      └──────────────┘      └──────────────┘
  Puerto 5173          Puerto 3001           dev.db
       │                    │
       └──────── Proxy ─────┘
```

### Modelo de Datos

```prisma
model User {
  id        Int       @id @default(autoincrement())
  name      String
  email     String    @unique
  role      String    @default("USER")    // USER | ADMIN
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  tasks     Task[]
  projects  Project[]
}

model Project {
  id          Int      @id @default(autoincrement())
  name        String
  description String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  userId      Int
  user        User     @relation(fields: [userId], references: [id])
  tasks       Task[]
}

model Task {
  id          Int       @id @default(autoincrement())
  title       String
  description String    @default("")
  status      String    @default("TODO")    // TODO | IN_PROGRESS | DONE
  priority    String    @default("MEDIUM")  // LOW | MEDIUM | HIGH | URGENT
  dueDate     DateTime?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  userId      Int
  projectId   Int
  user        User      @relation(fields: [userId], references: [id])
  project     Project   @relation(fields: [projectId], references: [id])
}
```

### API Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/users | Lista usuarios con conteo de tareas |
| GET | /api/users/:id | Usuario con proyectos y tareas |
| GET | /api/projects | Lista proyectos con conteo de tareas |
| POST | /api/projects | Crea proyecto |
| GET | /api/tasks | Lista tareas (filtros: status, priority, userId) |
| POST | /api/tasks | Crea tarea |
| PATCH | /api/tasks/:id | Actualiza tarea |
| DELETE | /api/tasks/:id | Elimina tarea |

### Funcionalidades del Frontend

- **Tablero Kanban**: Columnas TODO, IN_PROGRESS, DONE con drag & drop.
- **CRUD de tareas**: Crear, editar, eliminar tareas con modal.
- **Filtros**: Por prioridad y usuario.
- **Proyectos**: Lista con progreso, crear proyectos, ver tareas del proyecto.
- **Usuarios**: Directorio con detalle de proyectos y tareas asignadas.
- **Documentación automática**: API docs generadas desde el schema.

---

## 12. Ejercicios Prácticos

### Ejercicio 1: Agregar una nueva columna "Not started"

**Objetivo**: Añadir un nuevo estado "NOT_STARTED" al modelo Task y actualizar el Kanban.

1. Modificar `schema.prisma`: cambiar el comentario del campo `status` para incluir "NOT_STARTED".
2. Ejecutar `npx prisma db push` para sincronizar.
3. En `server/index.js`: el GET de tasks ya acepta cualquier status, no requiere cambios.
4. En `TaskBoardPage.jsx`: agregar una nueva columna al array `columns`.
5. En `TaskForm.jsx`: agregar la opción en el select de status.
6. Actualizar el seed para incluir tareas con status "NOT_STARTED".

### Ejercicio 2: Endpoint de estadísticas

**Objetivo**: Crear un endpoint `/api/stats` que devuelva estadísticas agregadas.

1. En `server/index.js`, agregar:
   ```javascript
   app.get('/api/stats', async (req, res) => {
     const totalTasks = await prisma.task.count()
     const byStatus = await prisma.task.groupBy({
       by: ['status'],
       _count: true,
     })
     const byPriority = await prisma.task.groupBy({
       by: ['priority'],
       _count: true,
     })
     res.json({ totalTasks, byStatus, byPriority })
   })
   ```
2. Crear un nuevo componente `StatsPage.jsx` que muestre los datos.
3. Agregar una ruta y un enlace en el Navbar.

### Ejercicio 3: Paginación en el listado de tareas

**Objetivo**: Implementar paginación en el endpoint GET /api/tasks.

1. Modificar el endpoint para aceptar `page` y `limit` query params.
2. Usar `skip` y `take` en el `findMany`.
3. Devolver también el total de registros para calcular páginas.
4. En el frontend, agregar controles de paginación.

### Ejercicio 4: Migrar de SQLite a PostgreSQL

**Objetivo**: Cambiar la base de datos de SQLite a PostgreSQL.

1. Instalar PostgreSQL local o usar Docker:
   ```bash
   docker run -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres
   ```
2. Modificar `schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
3. Actualizar `.env`:
   ```
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/taskmanager"
   ```
4. Ejecutar `npx prisma generate && npx prisma db push`.
5. Sembrar datos nuevamente con `npm run db:seed`.
6. Nota: PostgreSQL soporta enums nativos, puedes mejorar el schema:
   ```prisma
   enum Status { TODO IN_PROGRESS DONE }
   model Task {
     status Status @default(TODO)
   }
   ```

### Ejercicio 5: Agregar autenticación

**Objetivo**: Proteger los endpoints de la API con JWT.

1. Instalar `jsonwebtoken` y `bcrypt`:
   ```bash
   npm install jsonwebtoken bcrypt
   ```
2. Agregar campo `password` al modelo User.
3. Crear endpoint `POST /api/auth/login` que valide credenciales y devuelva un token JWT.
4. Crear middleware de autenticación que verifique el token en el header `Authorization`.
5. Aplicar el middleware a los endpoints protegidos.
6. En el frontend, guardar el token en localStorage y enviarlo en cada request.

---

## 13. Cómo Ejecutar este Proyecto

### Requisitos

- Node.js 18+
- npm 9+

### Instalación rápida

```bash
# 1. Instalar dependencias y configurar la base de datos
npm run setup

# Esto ejecuta:
#   npm install
#   npx prisma generate
#   npx prisma db push
#   node prisma/seed.js
```

### Instalación paso a paso

```bash
# 1. Instalar dependencias
npm install

# 2. Generar el cliente de Prisma
npx prisma generate

# 3. Crear la base de datos SQLite y aplicar el schema
npx prisma db push

# 4. Sembrar datos de prueba
node prisma/seed.js
```

### Ejecutar en desarrollo

```bash
# Frontend + Backend simultáneamente
npm run dev:all

# O por separado:
npm run dev          # Frontend en http://localhost:5173
npm run dev:server   # Backend en http://localhost:3001
```

### Otros comandos útiles

```bash
# Abrir Prisma Studio (interfaz gráfica para explorar datos)
npx prisma studio

# Crear una nueva migración (después de cambiar el schema)
npx prisma migrate dev --name descripcion_del_cambio

# Ver migraciones aplicadas
npx prisma migrate status

# Resetear la base de datos (borra datos y recrea schema)
npx prisma migrate reset
```

### Estructura del proyecto

```
51-database/
├── index.html              # HTML principal
├── package.json            # Dependencias y scripts
├── vite.config.js          # Configuración de Vite (proxy /api)
├── .env                    # Variables de entorno (DATABASE_URL)
├── .env.example            # Ejemplo de variables de entorno
├── .gitignore              # Archivos ignorados por git
├── prisma/
│   ├── schema.prisma       # Schema de Prisma (modelos)
│   └── seed.js             # Script de seeding
├── server/
│   └── index.js            # Servidor Express con Prisma
└── src/
    ├── main.jsx            # Entry point de React
    ├── App.jsx             # Rutas de la aplicación
    ├── App.css             # Estilos globales (tema oscuro)
    ├── lib/
    │   └── api.js          # Instancia de Axios
    ├── components/
    │   ├── Navbar.jsx      # Barra de navegación
    │   ├── TaskCard.jsx    # Tarjeta de tarea para Kanban
    │   └── TaskForm.jsx    # Modal para crear/editar tareas
    └── pages/
        ├── HomePage.jsx    # Página de inicio (conceptos)
        ├── TaskBoardPage.jsx # Tablero Kanban
        ├── ProjectsPage.jsx  # Lista de proyectos
        ├── UsersPage.jsx     # Directorio de usuarios
        └── ApiDocsPage.jsx   # Documentación de la API
```

---

## Recursos Adicionales

| Recurso | Enlace |
|---------|--------|
| Documentación de Prisma | https://www.prisma.io/docs |
| Documentación de Drizzle | https://orm.drizzle.team |
| Prisma + Express (guía oficial) | https://www.prisma.io/docs/orm/prisma-client/deployment/express |
| SQLite | https://www.sqlite.org/docs.html |
| PostgreSQL | https://www.postgresql.org/docs/ |
| MongoDB | https://www.mongodb.com/docs/ |
| Conexión pooling con Prisma | https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/databases-connections/connection-pool |

---

## Licencia

MIT
