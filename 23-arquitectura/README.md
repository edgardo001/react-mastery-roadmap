# 22 — Arquitectura para Aplicaciones Empresariales

Una buena arquitectura determina si un proyecto es mantenible a largo plazo. Aprenderás la estructura feature-based, la separación en capas (componentes, hooks, servicios, stores), patrones como el Error Boundary y el Provider Composition, y cómo organizar un proyecto para que crezca sin dolor con múltiples desarrolladores.

Estructura de carpetas, patrones y convenciones para apps escalables.

## Estructura Feature-based (recomendada)

```
src/
├── features/
│   ├── auth/
│   │   ├── components/
│   │   │   ├── LoginForm.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── services/
│   │   │   └── authApi.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   └── index.js
│   ├── users/
│   │   ├── components/
│   │   │   ├── UserTable.jsx
│   │   │   ├── UserForm.jsx
│   │   │   └── UserFilters.jsx
│   │   ├── hooks/
│   │   │   └── useUsers.js
│   │   ├── services/
│   │   │   └── usersApi.js
│   │   ├── types/
│   │   │   └── user.ts
│   │   └── index.js
│   └── products/
├── components/             # Componentes compartidos (UI kit)
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   └── Table.jsx
│   └── layouts/
│       ├── MainLayout.jsx
│       └── AuthLayout.jsx
├── hooks/                  # Hooks globales
│   ├── useDebounce.js
│   └── useMediaQuery.js
├── lib/                    # Librerías/configuraciones
│   ├── axios.js
│   └── queryClient.js
├── routes/
│   └── index.jsx           # Definición de rutas
├── stores/                 # Estado global (Zustand)
│   ├── authStore.js
│   └── themeStore.js
├── utils/                  # Funciones puras helper
│   ├── formatDate.js
│   └── validators.js
├── types/                  # Tipos globales (TypeScript)
│   └── global.d.ts
├── App.jsx
└── main.jsx
```

## Principios de arquitectura

### Separación de responsabilidades

```
Componente (UI + estado local)
  → Hook personalizado (lógica de negocio reutilizable)
    → Servicio/API (comunicación con backend)
      → Axios instance (configuración HTTP)
```

### Capas

| Capa | Responsabilidad | No debe |
|------|----------------|---------|
| **Componentes** | Renderizar UI, manejar eventos | Llamar APIs directamente |
| **Hooks** | Lógica de estado, efectos, data fetching | Renderizar JSX |
| **Servicios** | Llamadas a API, transformación de datos | Usar hooks de React |
| **Store** | Estado global (Zustand) | Lógica de UI |
| **Utils** | Funciones puras, helpers, formatos | Tener efectos secundarios |

### Patrones clave

**Custom hooks para data fetching:**
```jsx
// features/users/hooks/useUsers.js
const useUsers = (filters) => {
  const queryClient = useQueryClient();

  const list = useQuery({
    queryKey: ['users', filters],
    queryFn: () => usersApi.list(filters),
  });

  const create = useMutation({
    mutationFn: usersApi.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] }),
  });

  return { list, create };
};
```

**Composición sobre configuración:**
```jsx
// features/users/index.js — punto de entrada del feature
export { UserList } from './components/UserList';
export { UserForm } from './components/UserForm';
export { useUsers } from './hooks/useUsers';
```

## Configuración robusta

```jsx
// lib/axios.js
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptores centralizados
api.interceptors.response.use(
  (res) => res.data, // extraer data automáticamente
  (error) => {
    const message = error.response?.data?.message || 'Error inesperado';
    // toast.error(message); // notificación global
    return Promise.reject(new Error(message));
  }
);
```

## Gestión de errores global

```jsx
// components/ErrorBoundary.jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Error no capturado:', error, info);
    // Enviar a servicio de monitoreo (Sentry, etc.)
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    return this.props.children;
  }
}
```

## Proyecto

Reestructura la app completa (login, usuarios, productos) usando la arquitectura feature-based:
- Cada feature con sus propios componentes, hooks, servicios y tipos
- UI kit compartido en `components/ui/`
- Layouts separados (AuthLayout vs MainLayout)
- Store de Zustand para estado global
- Error boundaries por ruta

## Ejercicios

1. Implementa un sistema de permisos (roles: admin, editor, viewer) que oculte/muestre features
2. Crea un módulo de auditoría que loguee cada acción del usuario
3. Implementa un sistema de notificaciones global (toast stack) usando Zustand
4. Agrega un servicio de monitoreo (Sentry o similar) para errores en producción
5. Implementa testing de integración para un feature completo

## Cómo ejecutar

```bash
cd 23-arquitectura
npm install
npm run dev
```

Abre http://localhost:5173. Explora la estructura feature-based en src/features/.
