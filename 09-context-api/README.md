# 09 — Context API

El Context API de React te permite compartir datos entre componentes sin pasar props manualmente por cada nivel (prop drilling). Aprenderás a crear contextos con createContext, consumirlos con useContext, implementar el patrón Provider, y combinar múltiples contextos. Verás casos reales como tema visual, autenticación y carrito de compras.

Context API permite compartir datos entre componentes sin pasar props manualmente por cada nivel (prop drilling).

## createContext + useContext

```jsx
import { createContext, useContext, useState } from 'react';

// 1. Crear el contexto
const AuthContext = createContext(null);

// 2. Provider (envuelve la app)
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

```jsx
// 3. Consumir en cualquier hijo
const LoginButton = () => {
  const { user, login, logout } = useContext(AuthContext);

  if (user) return <button onClick={logout}>Cerrar sesión</button>;
  return <button onClick={() => login({ name: "Ana" })}>Iniciar sesión</button>;
};
```

## Provider pattern

```jsx
// providers/AppProviders.jsx
const AppProviders = ({ children }) => (
  <AuthProvider>
    <ThemeProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </ThemeProvider>
  </AuthProvider>
);
```

## Custom hook con contexto

```jsx
// hooks/useAuth.js
const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
};
```

## Cuándo usar Context (vs props vs estado global)

| Propósito | Solución |
|-----------|----------|
| Tema, idioma, usuario | Context API ✅ |
| Estado de formulario | Estado local ✅ |
| Datos de servidor | TanStack Query ✅ |
| Estado global complejo | Zustand / Redux ✅ |

## Proyecto

Crea un ThemeContext que:
- Almacene el tema (light/dark)
- Proporcione función toggle
- Cambie clases CSS en toda la app
- Persista en localStorage

## Ejercicios

1. AuthContext con login/logout y usuario almacenado
2. CartContext: añadir, quitar, vaciar, contar items del carrito
3. LanguageContext: cambiar idioma de la app (es/en), usar un objeto de traducciones
4. NotificationsContext: mostrar notificaciones toast desde cualquier componente

## ▶️ Cómo ejecutar

```bash
cd 09-context-api
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
