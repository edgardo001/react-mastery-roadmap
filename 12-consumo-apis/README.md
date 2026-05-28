# 12 — Consumo de APIs

Toda aplicación empresarial necesita comunicarse con un backend. Aprenderás tres enfoques: fetch nativo, axios con interceptores, y TanStack Query (React Query) para manejo avanzado de caché. Cubriremos loading states, errores, mutaciones, re-fetch automático, y optimistic updates.

## Fetch API

```jsx
const getUsers = async () => {
  const res = await fetch('/api/users');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};
```

### Configuración de fetch

```jsx
const request = async (url, options = {}) => {
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  const res = await fetch(url, config);
  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || `HTTP ${res.status}`);
  }
  return res.json();
};

// GET
const users = await request('/api/users');

// POST con body
const newUser = await request('/api/users', {
  method: 'POST',
  body: JSON.stringify({ name: 'Ana', email: 'ana@mail.com' }),
});
```

## Axios

```bash
npm install axios
```

```jsx
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

// Interceptor de request (añadir token)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Interceptor de response (manejar 401)
api.interceptors.response.use(
  (res) => res.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

### Uso

```jsx
import api from '../lib/api';

const getUsers = () => api.get('/users');
const createUser = (data) => api.post('/users', data);
const updateUser = (id, data) => api.put(`/users/${id}`, data);
const deleteUser = (id) => api.delete(`/users/${id}`);
```

## TanStack Query (React Query)

```bash
npm install @tanstack/react-query
```

```jsx
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 min
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

// App.jsx
<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

### useQuery

```jsx
const { data, isLoading, error, refetch } = useQuery({
  queryKey: ['users', { page, search }],
  queryFn: () => api.get(`/users?page=${page}&q=${search}`),
  select: (data) => data.users, // transformar respuesta
});
```

### useMutation

```jsx
const mutation = useMutation({
  mutationFn: (newUser) => api.post('/users', newUser),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['users'] });
  },
});

mutation.mutate({ name: 'Ana', email: 'ana@mail.com' });
```

## Proyecto

Crea un CRUD completo de usuarios con:
- Lista con TanStack Query (con refetch manual)
- Crear usuario con mutation y redirect
- Editar con datos precargados
- Eliminar con confirmación
- Estados: loading, error, empty, success

## Ejercicios

1. Implementa paginación con TanStack Query (keepPreviousData)
2. Implementa búsqueda con debounce + TanStack Query
3. Implementa infinite scroll con `useInfiniteQuery`
4. Agrega un indicador "actualizando..." mientras refetch en background

## ▶️ Cómo ejecutar

```bash
cd 12-consumo-apis
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
Los datos se obtienen de jsonplaceholder.typicode.com (API pública).
