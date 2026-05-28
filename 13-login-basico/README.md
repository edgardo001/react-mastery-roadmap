# 13 — Login Básico con Context + localStorage

El login es la puerta de entrada de cualquier app empresarial. Aprenderás a implementar un sistema de autenticación completo usando Context API y localStorage: formulario de login, persistencia de sesión, rutas protegidas, cierre de sesión, y detección de sesión al cargar la aplicación.

Un sistema de autenticación básico usando Context API y localStorage.

## Estructura

```
src/
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Login.jsx
│   └── Dashboard.jsx
├── components/
│   └── ProtectedRoute.jsx
├── hooks/
│   └── useAuth.js
└── App.jsx
```

## AuthContext

```jsx
import { createContext, useState, useCallback } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email, password) => {
    // Simular llamada API
    const userData = { email, name: email.split('@')[0] };
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('user');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

## ProtectedRoute

```jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = () => {
  const { user } = useAuth();
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};
```

## Uso en App

```jsx
<AuthProvider>
  <RouterProvider router={createBrowserRouter([
    {
      element: <Layout />,
      children: [
        { path: "/login", element: <Login /> },
        {
          element: <ProtectedRoute />,
          children: [
            { path: "/dashboard", element: <Dashboard /> },
          ],
        },
      ],
    },
  ])} />
</AuthProvider>
```

## Proyecto

Crea una app completa con:
- Login con email/password (simulado)
- Almacenar usuario en localStorage
- Ruta protegida que redirige a /login
- Botón de logout en Dashboard
- Navbar que muestra usuario logueado

## Ejercicios

1. Agrega registro de usuario (guardar en localStorage)
2. Agrega "Recordarme" checkbox (persistir sesión vs solo en sesión)
3. Agrega timeout de sesión (logout automático después de X minutos)
4. Muestra la hora del último login en el Dashboard

## ▶️ Cómo ejecutar

```bash
cd 13-login-basico
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
Usa usuario simulado: cualquier email y password funcionan.
