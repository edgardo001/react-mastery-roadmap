# 16 — Servir React con Express

En producción, React se compila a archivos estáticos que necesitan un servidor web. Aprenderás a configurar Express para servir el build de React, crear rutas API REST, manejar variables de entorno, configurar el proxy de Vite para desarrollo, y preparar tu app para producción con middlewares de seguridad.

En producción, React se compila a archivos estáticos (HTML, CSS, JS) que se sirven con un servidor web. Express es el servidor Node.js más común para esto.

## Estructura del proyecto

```
/
├── server/
│   ├── index.js          # Servidor Express
│   └── .env
├── src/                   # Código React (Vite)
├── dist/                  # Build de producción (generado)
├── package.json
└── vite.config.js
```

## Servidor Express básico

```js
import express from 'express';
import { config } from 'dotenv';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

config();

const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = dirname(fileURLToPath(import.meta.url));

// Servir archivos estáticos del build de React
app.use(express.static(join(__dirname, '../dist')));

// API routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Todas las demás rutas → index.html (SPA)
app.get('*', (req, res) => {
  res.sendFile(join(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
```

## Configuración en package.json

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "server": "node server/index.js",
    "start": "npm run build && node server/index.js"
  },
  "type": "module"
}
```

## Variables de entorno

```bash
# .env (raíz)
VITE_API_URL=http://localhost:3000/api

# .env (server)
PORT=3000
DATABASE_URL=...
JWT_SECRET=...
```

## Vite proxy (desarrollo)

```js
// vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});
```

## Rutas API con Express

```js
import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  // validar contra DB
  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token, user: { email } });
});

app.get('/api/users', authenticate, (req, res) => {
  // query params: ?page=1&pageSize=10&search=&sortField=id&sortDirection=asc
  // devolver datos paginados
});
```

## Proyecto

Crea un servidor Express completo que:
- Sirva el build de React (`/dist`)
- Tenga rutas API para el login y CRUD de usuarios
- Use variables de entorno
- Tenga middleware de autenticación JWT
- Use cors y rate-limiting

## Ejercicios

1. Agrega logging con morgan
2. Implementa rate limiting con express-rate-limit
3. Agrega compresión con compression
4. Implementa helmet para seguridad de headers HTTP
5. Agrega soporte para archivos estáticos (imágenes subidas por usuarios)

## Cómo ejecutar

```bash
# Terminal 1: Frontend (desarrollo)
cd 17-servir-express
npm install
npm run dev

# Terminal 2: Backend
npm run server
```

El frontend corre en :5173 y el backend en :3001. El proxy de Vite redirige /api al backend.
