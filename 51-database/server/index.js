import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()

app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`)
  next()
})

app.get('/api/users', async (req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      include: {
        _count: { select: { tasks: true, projects: true } },
      },
    })
    res.json(users)
  } catch (e) { next(e) }
})

app.get('/api/users/:id', async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(req.params.id) },
      include: {
        projects: true,
        tasks: true,
      },
    })
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' })
    res.json(user)
  } catch (e) { next(e) }
})

app.get('/api/projects', async (req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        _count: { select: { tasks: true } },
      },
    })
    res.json(projects)
  } catch (e) { next(e) }
})

app.post('/api/projects', async (req, res, next) => {
  try {
    const { name, description, userId } = req.body
    if (!name || !userId) {
      return res.status(400).json({ error: 'name y userId son requeridos' })
    }
    const project = await prisma.project.create({
      data: { name, description: description || '', userId: Number(userId) },
      include: {
        user: { select: { id: true, name: true, email: true } },
        _count: { select: { tasks: true } },
      },
    })
    res.status(201).json(project)
  } catch (e) { next(e) }
})

app.get('/api/tasks', async (req, res, next) => {
  try {
    const where = {}
    if (req.query.status) where.status = req.query.status
    if (req.query.priority) where.priority = req.query.priority
    if (req.query.userId) where.userId = Number(req.query.userId)

    const tasks = await prisma.task.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
        project: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    })
    res.json(tasks)
  } catch (e) { next(e) }
})

app.post('/api/tasks', async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, userId, projectId } = req.body
    if (!title || !userId || !projectId) {
      return res.status(400).json({ error: 'title, userId y projectId son requeridos' })
    }
    const task = await prisma.task.create({
      data: {
        title,
        description: description || '',
        status: status || 'TODO',
        priority: priority || 'MEDIUM',
        dueDate: dueDate ? new Date(dueDate) : null,
        userId: Number(userId),
        projectId: Number(projectId),
      },
      include: {
        user: { select: { id: true, name: true, email: true } },
        project: { select: { id: true, name: true } },
      },
    })
    res.status(201).json(task)
  } catch (e) { next(e) }
})

app.patch('/api/tasks/:id', async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, userId, projectId } = req.body
    const data = {}
    if (title !== undefined) data.title = title
    if (description !== undefined) data.description = description
    if (status !== undefined) data.status = status
    if (priority !== undefined) data.priority = priority
    if (dueDate !== undefined) data.dueDate = dueDate ? new Date(dueDate) : null
    if (userId !== undefined) data.userId = Number(userId)
    if (projectId !== undefined) data.projectId = Number(projectId)

    const task = await prisma.task.update({
      where: { id: Number(req.params.id) },
      data,
      include: {
        user: { select: { id: true, name: true, email: true } },
        project: { select: { id: true, name: true } },
      },
    })
    res.json(task)
  } catch (e) { next(e) }
})

app.delete('/api/tasks/:id', async (req, res, next) => {
  try {
    await prisma.task.delete({ where: { id: Number(req.params.id) } })
    res.status(204).end()
  } catch (e) { next(e) }
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: err.message || 'Error interno del servidor' })
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
