# 37 — Microfrontends con Module Federation

Los microfrontends extienden el concepto de microservicios al frontend: cada equipo desarrolla y despliega su parte de la UI de forma independiente. Module Federation (Webpack 5) permite cargar aplicaciones remotas en tiempo de ejecución.

## Conceptos

### ¿Por qué microfrontends?

| Problema | Solución |
|----------|----------|
| Monolito frontend enorme | Dividir en aplicaciones pequeñas |
| Equipos pisándose | Cada equipo dueño de su microfrontend |
| Tecnología única | Cada microfrontend puede usar React, Vue, Angular |
| Despliegue lento | Cada microfrontend se despliega independientemente |

### Module Federation (Webpack 5)

```js
// host/webpack.config.js (aplicación contenedora)
const { ModuleFederationPlugin } = require('webpack').container;

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'host',
      remotes: {
        dashboard: 'dashboard@http://localhost:3001/remoteEntry.js',
        users: 'users@http://localhost:3002/remoteEntry.js',
        products: 'products@http://localhost:3003/remoteEntry.js',
      },
      shared: {
        react: { singleton: true, requiredVersion: '^19.0.0' },
        'react-dom': { singleton: true },
      },
    }),
  ],
};
```

```js
// microfrontend-dashboard/webpack.config.js
module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'dashboard',
      filename: 'remoteEntry.js',
      exposes: {
        './Dashboard': './src/App',
        './Widget': './src/components/Widget',
      },
      shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
    }),
  ],
};
```

### Host cargando microfrontends

```jsx
// Host: carga remota con React.lazy + Suspense
const Dashboard = React.lazy(() => import('dashboard/Dashboard'));
const UsersList = React.lazy(() => import('users/UsersList'));

const App = () => (
  <Suspense fallback={<GlobalSpinner />}>
    <header>Host Application</header>
    <nav>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/users">Usuarios</Link>
    </nav>
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/users" element={<UsersList />} />
    </Routes>
  </Suspense>
);
```

### Comunicación entre microfrontends

```js
// shared/EventBus.js — todos los microfrontends comparten este bus
class MicroEventBus {
  constructor() {
    window.__events = window.__events || new Map();
  }

  on(event, callback) {
    window.__events.set(event, callback);
  }

  emit(event, data) {
    const handler = window.__events.get(event);
    if (handler) handler(data);
  }
}

export const microBus = new MicroEventBus();
```

```jsx
// Microfrontend A emite
microBus.emit('user.selected', { userId: 123 });

// Microfrontend B recibe
useEffect(() => {
  microBus.on('user.selected', (data) => {
    setSelectedUser(data.userId);
  });
}, []);
```

### Estado global compartido

```js
// shared/store.js — store global compartido vía custom event
const createGlobalStore = (initialState) => {
  let state = initialState;
  const listeners = new Set();

  return {
    getState: () => state,
    setState: (partial) => {
      state = { ...state, ...partial };
      window.dispatchEvent(new CustomEvent('store:change', { detail: state }));
      listeners.forEach(l => l(state));
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
};
```

### Estrategias de despliegue

```
Host (app contenedora)   → puerto 3000
  ├── Dashboard (MF)     → puerto 3001
  ├── Users (MF)         → puerto 3002
  └── Products (MF)      → puerto 3003
```

- Cada microfrontend tiene su propio CI/CD
- Se despliegan independientemente
- El host se despliega solo cuando cambia el layout o shell
- Versionado: los remotes pueden tener múltiples versiones

## ▶️ Cómo ejecutar

```bash
cd 37-microfrontends
npm install
npm run dev
```

Nota: Este proyecto requiere conectar múltiples aplicaciones. El README explica el patrón; la implementación completa necesita Webpack 5 Module Federation con varios servidores.
