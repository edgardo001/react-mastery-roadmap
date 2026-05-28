# 08 — React Router DOM v7

El enrutamiento es esencial en cualquier SPA. Aprenderás a configurar React Router v7 con createBrowserRouter, crear layouts con Outlet, navegar entre páginas con Link y useNavigate, leer parámetros de ruta y query strings, proteger rutas, y mostrar páginas 404 personalizadas.

React Router es el router estándar para SPA en React. Permite navegar entre páginas sin recargar el navegador.

## Instalación

```bash
npm install react-router-dom
```

## CreateBrowserRouter (recomendado)

```jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "productos/:id", element: <ProductoDetalle /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;
```

## Layout con Outlet

```jsx
import { Outlet, Link } from 'react-router-dom';

const Layout = () => (
  <div>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/dashboard">Dashboard</Link>
    </nav>
    <main>
      <Outlet /> {/* aquí se renderiza la ruta hija */}
    </main>
  </div>
);
```

## useNavigate

```jsx
const navigate = useNavigate();

const handleLogin = () => {
  // después de login exitoso
  navigate('/dashboard', { replace: true });
};
```

## useParams

```jsx
const ProductoDetalle = () => {
  const { id } = useParams();
  // fetch /api/productos/${id}
};
```

## useSearchParams (query string)

```jsx
const [searchParams, setSearchParams] = useSearchParams();
const page = searchParams.get('page') || '1';

setSearchParams({ page: '2', q: 'busqueda' });
```

## Ruta 404

```jsx
{ path: "*", element: <NotFound /> }
```

## Proyecto

Crea una app con:
- Layout con sidebar y header
- Rutas: Home, Login, Dashboard, Perfil, Productos/:id
- 404 personalizado
- Navegación con Link y NavLink (active styles)
- Redirección post-login con useNavigate

## Ejercicios

1. Implementa rutas anidadas con Outlet (3 niveles de profundidad)
2. Crea un breadcrumb dinámico que lea la ruta actual
3. Pasa estado entre rutas con `navigate('/ruta', { state: { ... } })` y `useLocation().state`
4. Implementa lazy loading de rutas con `React.lazy` + `Suspense`

## ▶️ Cómo ejecutar

```bash
cd 08-react-router
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.

Las rutas disponibles: /, /login, /dashboard, /profile, /products/1, y cualquier ruta no definida muestra 404.
