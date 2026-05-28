# 20 — Estado Global con Zustand

Zustand es la librería de estado global más minimalista del ecosistema React, sin providers ni boilerplate. Aprenderás a crear stores con acciones síncronas y asíncronas, persistir estado en localStorage con middleware, optimizar renders con selectores, integrar DevTools, y combinarlo con Context para SSR/testing.

Zustand es una librería de estado global minimalista, sin providers, sin boilerplate.

## Instalación

```bash
npm install zustand
```

## Store básico

```jsx
import { create } from 'zustand';

const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

// Uso en componente
const count = useStore((state) => state.count);
const increment = useStore((state) => state.increment);
```

## Store con acciones asíncronas

```jsx
import { create } from 'zustand';
import api from '../lib/api';

const useAuthStore = create((set, get) => ({
  user: null,
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      set({ user: data.user, loading: false });
    } catch (err) {
      set({ error: err.response?.data?.message || 'Error al iniciar sesión', loading: false });
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null });
  },

  checkAuth: async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const { data } = await api.get('/me');
      set({ user: data.user });
    } catch {
      localStorage.removeItem('token');
    }
  },
}));
```

## Persistencia con middleware

```jsx
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((state) => ({
        theme: state.theme === 'light' ? 'dark' : 'light',
      })),
    }),
    {
      name: 'theme-storage', // key en localStorage
      partialize: (state) => ({ theme: state.theme }), // qué persistir
    }
  )
);
```

## Selectores para performance

```jsx
// ❌ Mal: se suscribe a todo el store, re-renderiza en cualquier cambio
const store = useStore();

// ✅ Bien: selector específico, solo re-renderiza si cambia user
const user = useAuthStore((state) => state.user);

// ✅ Múltiples selectores
const { user, loading } = useAuthStore((state) => ({
  user: state.user,
  loading: state.loading,
}));

// ✅ Selector con useShallow para objetos/arrays
import { useShallow } from 'zustand/react/shallow';

const { user, login } = useAuthStore(
  useShallow((state) => ({ user: state.user, login: state.login }))
);
```

## Zustand + Context (para testing/SSR)

```jsx
import { createContext, useContext } from 'react';
import { createStore, useStore } from 'zustand';

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const storeRef = useRef(createAuthStore());
  return (
    <AuthContext.Provider value={storeRef.current}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuthContext = (selector) => {
  const store = useContext(AuthContext);
  if (!store) throw new Error('Falta AuthProvider');
  return useStore(store, selector);
};
```

## DevTools

```jsx
import { devtools } from 'zustand/middleware';

const useStore = create(
  devtools(
    (set) => ({
      // ... store
    }),
    { name: 'MiStore' } // nombre en React DevTools
  )
);
```

## Proyecto

Migra el estado de la app de Context API a Zustand:
- Auth store (login, logout, user, checkAuth con persistencia)
- Theme store (light/dark con persistencia)
- Notifications store (toast stack)
- UI store (sidebar abierta/cerrada, modales activos)

## Ejercicios

1. Implementa undo/redo en un store con `temporal` middleware
2. Crea un store de carrito de compras persistido
3. Implementa un middleware personalizado que loguee cada acción
4. Combina Zustand con TanStack Query (no los mezcles: Zustand para UI, Query para server state)

## Cómo ejecutar

```bash
cd 21-estado-global
npm install
npm run dev
```

Abre http://localhost:5173. Los stores tienen persistencia en localStorage.
