# 35 — Monolito Modular

El monolito modular organiza el código en módulos con límites bien definidos, pero todo se despliega como una sola aplicación. Es el punto medio entre un monolito tradicional y microservicios: tienes la simplicidad del despliegue monolítico con la cohesión de módulos independientes.

## Estructura

```
src/
├── modules/
│   ├── auth/
│   │   ├── application/     # Casos de uso
│   │   ├── domain/          # Entidades, reglas
│   │   ├── infrastructure/  # Repositorios, servicios externos
│   │   ├── presentation/    # Componentes React, controladores
│   │   └── index.js         # Punto de entrada del módulo
│   ├── users/
│   │   ├── application/
│   │   ├── domain/
│   │   ├── infrastructure/
│   │   ├── presentation/
│   │   └── index.js
│   └── products/
│       └── ...
├── shared/                  # Código compartido entre módulos
│   ├── ui/                  # Componentes base
│   ├── lib/                 # Utilidades, axios instance
│   └── types/               # Tipos compartidos
├── App.jsx
└── main.jsx
```

### Módulo independiente

```js
// modules/users/domain/User.js
class User {
  constructor({ id, name, email, role }) {
    if (!email?.includes('@')) throw new Error('Email inválido');
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
  }

  isAdmin() { return this.role === 'admin'; }
  canAccess(module) { /* reglas de permiso */ }
}
```

```js
// modules/users/application/ListUsersUseCase.js
class ListUsersUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute({ page, pageSize, search, sortField, sortDirection }) {
    return this.userRepository.findAll({ page, pageSize, search, sortField, sortDirection });
  }
}
```

```js
// modules/users/infrastructure/UserRepository.js
import api from '../../../shared/lib/axios';

class UserRepository {
  async findAll(params) {
    const { data } = await api.get('/users', { params });
    return data;
  }

  async findById(id) { return api.get(`/users/${id}`); }
  async save(user) { return api.post('/users', user); }
}
```

### Comunicación entre módulos

```js
// modules/auth/domain/events.js
class UserLoggedIn {
  constructor({ userId, timestamp }) {
    this.userId = userId;
    this.timestamp = timestamp;
  }
}

// modules/audit/infrastructure/AuditSubscriber.js
class AuditSubscriber {
  constructor(eventBus) {
    eventBus.subscribe('UserLoggedIn', this.handle.bind(this));
  }

  async handle(event) {
    await logAudit({ userId: event.userId, action: 'LOGIN', timestamp: event.timestamp });
  }
}
```

### Reglas del monolito modular

1. **Cada módulo tiene su propio dominio** — no compartir entidades entre módulos
2. **Comunicación solo vía interfaces** — nunca importar infrastructure de otro módulo
3. **Módulo = carpeta con sus 4 capas** — application, domain, infrastructure, presentation
4. **Shared es para utilidades, no para lógica de negocio**
5. **Un módulo puede exponer una API pública** (index.js) y mantener todo lo demás privado

## ▶️ Cómo ejecutar

```bash
cd 35-monolito-modular
npm install
npm run dev
```
