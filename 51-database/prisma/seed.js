import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const admin = await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@example.com',
      role: 'ADMIN',
    },
  })

  const alice = await prisma.user.create({
    data: {
      name: 'Alice García',
      email: 'alice@example.com',
      role: 'USER',
    },
  })

  const bob = await prisma.user.create({
    data: {
      name: 'Bob Martínez',
      email: 'bob@example.com',
      role: 'USER',
    },
  })

  const users = [admin, alice, bob]
  const statuses = ['TODO', 'IN_PROGRESS', 'DONE']
  const priorities = ['LOW', 'MEDIUM', 'HIGH', 'URGENT']

  for (const user of users) {
    for (let p = 1; p <= 2; p++) {
      const project = await prisma.project.create({
        data: {
          name: `Proyecto ${p} de ${user.name}`,
          description: `Descripción del proyecto ${p} asignado a ${user.name}. Este proyecto contiene tareas de ejemplo.`,
          userId: user.id,
        },
      })

      const taskCount = p === 1 ? 5 : 3
      for (let t = 1; t <= taskCount; t++) {
        const status = statuses[Math.floor(Math.random() * statuses.length)]
        const priority = priorities[Math.floor(Math.random() * priorities.length)]
        const hasDueDate = Math.random() > 0.5

        await prisma.task.create({
          data: {
            title: `Tarea ${t} del ${project.name}`,
            description: `Descripción detallada de la tarea ${t} en ${project.name}.`,
            status,
            priority,
            dueDate: hasDueDate ? new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000) : null,
            userId: user.id,
            projectId: project.id,
          },
        })
      }
    }
  }

  console.log('Base de datos sembrada correctamente.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
