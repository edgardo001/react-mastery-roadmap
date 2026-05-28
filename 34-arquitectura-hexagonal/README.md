# 34 — Arquitectura Hexagonal (Ports & Adapters)

La arquitectura hexagonal, también llamada Puertos y Adaptadores, aísla la lógica de negocio del mundo exterior. El dominio no depende de frameworks, bases de datos ni APIs externas. Ideal para aplicaciones donde la lógica de negocio es compleja y debe ser testeable sin infraestructura.

## Principios

```
┌──────────┐     ┌──────────────┐     ┌──────────┐
│  Input   │────▶│              │◀────│  Output  │
│ Adapters │     │   Domain     │     │ Adapters │
│ (API,    │     │  (Pure JS)   │     │ (DB,     │
│  HTTP)   │◀────│              │────▶│  Queue)  │
└──────────┘     └──────────────┘     └──────────┘
```

### Capas

| Capa | Responsabilidad | Dependencias |
|------|----------------|--------------|
| **Domain** | Entidades, value objects, repositorios (interfaces), servicios de dominio | Ninguna |
| **Application** | Casos de uso, DTOs, puertos (interfaces) | Domain |
| **Infrastructure** | Adaptadores: base de datos, API, mensajería | Application |
| **Presentation** | Controladores HTTP, formularios React | Application |

### Domain (corazón puro, sin dependencias)

```js
// domain/entities/User.js
class User {
  constructor({ id, name, email }) {
    this.id = id;
    this.name = name;
    this.email = email;
  }

  isValid() {
    return this.email.includes('@') && this.name.length > 0;
  }
}

// domain/ports/UserRepository.js
class UserRepository {
  async findAll() { throw new Error('Not implemented'); }
  async findById(id) { throw new Error('Not implemented'); }
  async save(user) { throw new Error('Not implemented'); }
}

// domain/services/UserService.js
class UserService {
  constructor(userRepo) {
    this.userRepo = userRepo; // depende de interfaz, no de implementación
  }

  async createUser(data) {
    const user = new User(data);
    if (!user.isValid()) throw new Error('Datos inválidos');
    return this.userRepo.save(user);
  }
}
```

### Application (casos de uso)

```js
// application/use-cases/CreateUserUseCase.js
class CreateUserUseCase {
  constructor(userRepo, emailService) {
    this.userRepo = userRepo;
    this.emailService = emailService;
  }

  async execute(data) {
    const user = new User(data);
    if (!user.isValid()) throw new Error('Datos inválidos');
    const saved = await this.userRepo.save(user);
    await this.emailService.sendWelcome(saved.email);
    return saved;
  }
}
```

### Infrastructure (adaptadores concretos)

```js
// infrastructure/repositories/MongoUserRepository.js
class MongoUserRepository {
  async findAll() { return db.collection('users').find().toArray(); }
  async save(user) { return db.collection('users').insertOne(user); }
}

// infrastructure/email/SmtpEmailService.js
class SmtpEmailService {
  async sendWelcome(email) { /* enviar email real */ }
}
```

### Presentation (adaptador de entrada)

```js
// presentation/controllers/UserController.js
class UserController {
  constructor(createUserUseCase, listUsersUseCase) {
    this.createUserUseCase = createUserUseCase;
    this.listUsersUseCase = listUsersUseCase;
  }

  async create(req, res) {
    try {
      const user = await this.createUserUseCase.execute(req.body);
      res.status(201).json(user);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
}
```

## Ventajas
- La lógica de negocio es testeable sin base de datos ni HTTP
- Puedes cambiar de base de datos sin tocar el dominio
- Los frameworks son detalles de infraestructura

## ▶️ Cómo ejecutar

```bash
cd 34-arquitectura-hexagonal
npm install
npm run dev
```
