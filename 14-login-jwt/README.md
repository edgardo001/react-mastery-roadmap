# 14 — Login con JWT (Access + Refresh Token)

La autenticación JWT es el estándar en aplicaciones web modernas. Aprenderás a manejar access tokens y refresh tokens, configurar axios interceptors para adjuntar el token automáticamente, implementar refresh silencioso cuando el token expira, y encolar peticiones fallidas durante la renovación.

Autenticación completa con tokens JWT, persistencia de sesión y renovación automática de token.

## Flujo JWT

```mermaid
flowchart LR
  A[Login] --> B[Server valida]
  B --> C[Devuelve access_token + refresh_token]
  C --> D[Cliente guarda ambos]
  D --> E[Access en cada request: Authorization Bearer]
  E --> F{Access expiró?}
  F -->|Sí| G[Usa refresh para obtener nuevo access]
  F -->|No| H[Request normal]
  G --> E
```

## Estructura

```
src/
├── context/
│   └── AuthContext.jsx       # login, logout, refresh
├── lib/
│   └── axios.js              # instancia axios con interceptors
├── pages/
│   ├── Login.jsx
│   └── Dashboard.jsx
├── components/
│   └── ProtectedRoute.jsx
└── hooks/
    └── useAuth.js
```

## Axios Interceptor para Refresh Token

```jsx
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Request: añadir access token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response: si 401, intentar refresh
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const { data } = await axios.post('/api/auth/refresh', { refreshToken });
        localStorage.setItem('access_token', data.accessToken);
        processQueue(null, data.accessToken);
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return api(originalRequest);
      } catch (err) {
        processQueue(err, null);
        localStorage.clear();
        window.location.href = '/login';
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
```

## Login

```jsx
const login = useCallback(async (email, password) => {
  const { data } = await axios.post('/api/auth/login', { email, password });
  localStorage.setItem('access_token', data.accessToken);
  localStorage.setItem('refresh_token', data.refreshToken);
  setUser(data.user);
}, []);
```

## Proyecto

Crea un login completo con:
- Formulario de login con validación
- Almacenamiento de access + refresh token
- Axios interceptor para refresh automático
- Protección de rutas
- Logout que limpia tokens
- Indicador de sesión expirada

## Ejercicios

1. Implementa "remember me": refresh token con expiry largo
2. Agrega una página de perfil que cargue datos protegidos
3. Maneja sesión múltiple (logout desde otro dispositivo)
4. Agrega una lista de "sesiones activas" que se pueda cerrar

## ▶️ Cómo ejecutar

```bash
cd 14-login-jwt
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
Simula autenticación JWT. Los tokens se guardan en localStorage y el interceptor de axios los gestiona automáticamente.
