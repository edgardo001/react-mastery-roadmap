# 🚀 Aprendiendo React 2026 — De Cero a Experto Empresarial

Ruta completa para aprender **React 19+** desde los fundamentos hasta arquitecturas empresariales. Cada concepto tiene su propia carpeta con teoría, ejemplos y ejercicios.

## 📦 Requisitos

- Node.js 20+ y npm/yarn/pnpm
- Conocimientos básicos de HTML, CSS y JavaScript
- VS Code (recomendado)

## 📚 Estructura del Curso

```
react/
├── 01-fundamentos-js/       # JavaScript moderno (ES6+) para React
├── 02-intro-react/          # Introducción a React con Vite
├── 03-componentes-props/    # Componentes y Props
├── 04-estados-eventos/      # useState, eventos, estado
├── 05-condicionales-listas/ # Renderizado condicional y listas
├── 06-use-effect/           # useEffect, ciclo de vida, side effects
├── 07-formularios/          # Formularios, validación, react-hook-form
├── 08-react-router/         # React Router DOM v7
├── 09-context-api/          # Context API y useContext
├── 10-custom-hooks/         # Hooks personalizados
├── 11-use-reducer/          # useReducer, lógica de estado compleja
├── 12-consumo-apis/         # Fetch, axios, TanStack Query
├── 13-login-basico/         # Login con Context + localStorage
├── 14-login-jwt/            # Autenticación JWT completa
├── 15-cookie-auth/          # Autenticación con cookies HttpOnly
├── 16-tabla-maestra/        # Tabla: ordenamiento, paginación, búsqueda
├── 17-servir-express/       # Servir React con Express
├── 18-pruebas-unitarias/    # Vitest + React Testing Library
├── 19-render-performance/   # useMemo, useCallback, memo, lazy
├── 20-react-query/          # TanStack Query (server state avanzado)
├── 21-estado-global/        # Zustand para estado global
├── 22-typescript-react/     # TypeScript + React
├── 23-arquitectura/         # Arquitectura limpia para apps empresariales
├── 24-docker-despliegue/    # Docker, CI/CD, deploy producción
└── README.md                # ← Este archivo
```

## 🧱 Nivel 1 — Fundamentos (Días 1–7)

| # | Carpeta | Tema |
|---|---------|------|
| 1 | `01-fundamentos-js` | `let/const`, arrow functions, template strings, destructuring, spread/rest, módulos, promesas, async/await, fetch |
| 2 | `02-intro-react` | JSX, ReactDOM, **Vite**, primer componente, fragmentos |
| 3 | `03-componentes-props` | Componentes funcionales, props, children, PropTypes, composición |
| 4 | `04-estados-eventos` | `useState`, eventos sintéticos, estado vs props, lifting state |
| 5 | `05-condicionales-listas` | `if/&&/ternario`, `.map()`, `.filter()`, keys, listas dinámicas |
| 6 | `06-use-effect` | `useEffect`, dependencias, fetch en efecto, cleanup, `useRef` |
| 7 | `07-formularios` | Componentes controlados, formularios complejos, react-hook-form, zod |

## ⚙️ Nivel 2 — Intermedio (Días 8–15)

| # | Carpeta | Tema |
|---|---------|------|
| 8 | `08-react-router` | `createBrowserRouter`, `<Outlet>`, params, navigate, guards |
| 9 | `09-context-api` | `createContext`, `useContext`, theme/auth contexts, provider pattern |
| 10 | `10-custom-hooks` | Hooks reutilizables: `useFetch`, `useLocalStorage`, `useDebounce` |
| 11 | `11-use-reducer` | `useReducer`, actions, dispatch, reducer pattern, contexto+reducer |
| 12 | `12-consumo-apis` | `fetch` + `async/await`, axios, interceptors, TanStack Query |
| 13 | `13-login-basico` | Login con Context + localStorage, formulario, ruta protegida |
| 14 | `14-login-jwt` | JWT: access + refresh token, axios interceptor, persistencia, logout |
| 15 | `15-cookie-auth` | Cookies HttpOnly, SameSite, CSRF, refresh silencioso |

## 🏗️ Nivel 3 — Avanzado / Empresarial (Días 16–24)

| # | Carpeta | Tema |
|---|---------|------|
| 16 | `16-tabla-maestra` | Tabla: búsqueda, ordenamiento, paginación, TanStack Table |
| 17 | `17-servir-express` | Servidor Express, servir build, API proxy, variables de entorno |
| 18 | `18-pruebas-unitarias` | Vitest, Testing Library, mocks, cobertura, pruebas de hooks |
| 19 | `19-render-performance` | `useMemo`, `useCallback`, `React.memo`, `lazy` + `Suspense`, profiling |
| 20 | `20-react-query` | TanStack Query: queries, mutations, stale time, caching, infinite scroll |
| 21 | `21-estado-global` | Zustand: stores, actions, persist middleware, devtools |
| 22 | `22-typescript-react` | TypeScript: tipado de props, hooks, eventos, genéricos |
| 23 | `23-arquitectura` | Feature folders, servicios, hooks, layouts, guards, enterprise patterns |
| 24 | `24-docker-despliegue` | Docker multi-stage, NGINX, GitHub Actions, deploy a VPS/cloud |

## 🛠️ Tecnologías y Librerías

| Herramienta | Uso |
|-------------|-----|
| **Vite** | Bundler y dev server |
| **React 19** | UI library |
| **React Router v7** | Routing SPA |
| **TanStack Query** | Server state / caching |
| **Zustand** | Estado global liviano |
| **Zod** | Validación de esquemas |
| **react-hook-form** | Formularios performantes |
| **Axios** | HTTP client con interceptors |
| **Vitest + Testing Library** | Testing unitario |
| **Express** | Servidor Node.js |
| **Docker** | Contenerización |

## 🚀 Cómo usar este repositorio

```bash
# 1. Clona o crea la carpeta raíz
cd react

# 2. Cada carpeta contiene su propio proyecto Vite
#    Ejemplo: entrar a una carpeta e iniciar
cd 02-intro-react
npm install
npm run dev

# 3. Sigue el orden numérico recomendado
```

## 📖 Metodología

1. **Lee** el README de la carpeta (explicación teórica)
2. **Analiza** el código del proyecto
3. **Modifica** y experimenta
4. **Completa** los ejercicios propuestos

---

> **React 2026 — Aprende haciendo, construye como profesional.**
