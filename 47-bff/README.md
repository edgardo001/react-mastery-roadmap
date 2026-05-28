# 47 - Patrón BFF (Backend for Frontend)

Backend for Frontend con Express.js + React + Vite.

## ¿Qué es el patrón BFF?

**BFF (Backend for Frontend)** es un patrón arquitectónico donde se crea un backend específico para cada frontend. En lugar de que una aplicación React se comunique directamente con microservicios internos, toda la comunicación pasa por una capa intermedia (el BFF) que orquesta, transforma y agrega datos.

### ¿Por qué existe BFF?

- **Mobile vs Desktop APIs**: Una app móvil necesita payloads pequeños y agregados; un dashboard desktop puede necesitar datos más detallados. Un solo API backend no puede optimizar para ambos.
- **Agregación**: Un frontend normalmente necesita datos de múltiples servicios (usuarios, órdenes, productos). Sin BFF, el frontend hace N llamadas y las combina en cliente.
- **Seguridad**: Los microservicios internos quedan ocultos detrás del BFF. El frontend nunca conoce la topología interna.
- **Transformación**: Cada frontend puede tener requisitos de datos distintos. El BFF transforma los datos internos al formato exacto que necesita el frontend.

### BFF vs API Gateway vs Llamada Directa

| Característica | Llamada Directa | API Gateway | BFF |
|---|---|---|---|
| Propósito | Comunicación directa | Puerta de entrada genérica | Backend dedicado al frontend |
| Agregación | Del lado del cliente | Limitada / genérica | Especializada por frontend |
| Seguridad | Expone API interna | Centralizada | Oculta servicios internos |
| Payload | Todo o nada | Transformación simple | Transformación a medida |
| Acoplamiento | Alto (conoce servicios) | Medio | Bajo (solo conoce BFF) |
| Mantenibilidad | Baja | Media | Alta |

### Beneficios Clave

1. **Ocultar servicios internos**: El frontend nunca expone direcciones de microservicios, bases de datos o detalles de infraestructura.
2. **Reducir payload**: El BFF filtra campos sensibles (contraseñas, notas internas) y devuelve solo lo necesario.
3. **Transformar datos**: Convierte formatos internos (IDs, códigos) a lo que el frontend necesita (nombres, etiquetas).
4. **Manejar autenticación**: Cookies HttpOnly protegidas, tokens manejados del lado del servidor.
5. **Agregación**: El BFF combina múltiples respuestas de microservicios en una sola llamada optimizada.

## Implementación con Express.js

### Estructura del Proyecto

```
47-bff/
├── server/
│   └── index.js          # BFF Server (Express, puerto 3001)
├── src/
│   ├── lib/
│   │   ├── bffClient.js  # Cliente Axios con credenciales
│   │   └── mockApi.js    # Simulación de microservicios
│   ├── pages/
│   │   ├── HomePage.jsx       # Página educativa
│   │   ├── DashboardPage.jsx  # Dashboard agregado
│   │   ├── UsersPage.jsx      # Usuarios vía BFF
│   │   └── OrdersPage.jsx     # Órdenes vía BFF
│   ├── components/
│   │   └── Navbar.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

### Agregación de Datos (Server-Side)

El BFF recibe una solicitud del frontend y orquesta múltiples llamadas a microservicios internos:

```js
// El frontend hace UNA sola llamada
GET /api/bff/dashboard

// El BFF internamente llama a 3 microservicios en paralelo
const [users, orders, products] = await Promise.all([
  getUsers(),   // microservicio de usuarios
  getOrders(),  // microservicio de órdenes
  getProducts() // microservicio de productos
]);

// Agrega, transforma y responde
res.json({
  totalUsers: users.length,
  totalOrders: orders.length,
  recentOrders: orders.sort(...).slice(0, 5).map(o => ({
    product: products.find(p => p.id === o.productId).name,
    userName: users.find(u => u.id === o.userId).name,
    status: o.status,
    date: o.date
  })),
  topProducts: productos más vendidos calculado de órdenes
});
```

### Autenticación con Cookies HttpOnly

```js
// Login: el BFF setea una cookie que el frontend nunca toca
app.post('/api/bff/auth/login', (req, res) => {
  res.cookie('session', token, {
    httpOnly: true,  // Inaccesible desde JavaScript
    sameSite: 'strict',
    maxAge: 24 * 60 * 60 * 1000
  });
  res.json({ ok: true });
});

// El frontend solo envía credenciales automáticamente
axios.post('/api/bff/auth/login', creds, { withCredentials: true });
```

### Rate Limiting

```js
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutos
  max: 100,                   // máximo 100 peticiones
  message: { error: 'Demasiadas solicitudes' }
});

app.use('/api/bff', limiter);
```

### Transformación de Datos

El BFF filtra campos sensibles antes de enviar datos al frontend:

```js
// Microservicio devuelve: { id, name, email, role, password, internalNotes }
// BFF transforma a:      { id, name, email, role }
app.get('/api/bff/users', async (req, res) => {
  const users = await getUsers();
  const safe = users.map(({ password, internalNotes, ...user }) => user);
  res.json(safe);
});
```

## Proyecto: Dashboard con BFF

Este proyecto simula 3 microservicios internos:
- **Usuarios** (`mockApi.getUsers()`)
- **Órdenes** (`mockApi.getOrders()`)
- **Productos** (`mockApi.getProducts()`)

El BFF (Express en puerto 3001) orquesta estos servicios y expone endpoints optimizados para el frontend React.

### Endpoints del BFF

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/bff/dashboard` | Dashboard agregado (stats, órdenes recientes, top productos) |
| GET | `/api/bff/users` | Lista de usuarios (campos sensibles filtrados) |
| GET | `/api/bff/users/:id` | Usuario con sus órdenes |
| GET | `/api/bff/orders` | Órdenes con nombres de productos y usuarios |
| GET | `/api/bff/orders/:id` | Detalle de orden individual |
| POST | `/api/bff/auth/login` | Login (setea cookie HttpOnly) |
| POST | `/api/bff/auth/logout` | Logout (limpia cookie) |
| GET | `/api/bff/auth/me` | Ver sesión actual |

## Ejercicios Prácticos

1. **Agregar un nuevo microservicio**: Crea un mock de "pagos" en `mockApi.js` y agrégalo al dashboard del BFF mostrando total recaudado por método de pago.

2. **Filtros avanzados**: Añade un endpoint `GET /api/bff/orders?dateFrom=2026-05-01&status=pendiente` que filtre del lado del BFF.

3. **Cacheo en memoria**: Implementa un caché simple (ej. `Map` con TTL) en el BFF para reducir llamadas repetitivas a los mocks.

4. **WebSocket / SSE**: Agrega un endpoint SSE en el BFF que empuje actualizaciones periódicas al dashboard.

5. **Despliegue con Docker**: Crea un `Dockerfile` para el BFF y otro para el frontend (Nginx para SPA). Usa `docker-compose` para orquestar ambos.

## Cómo Ejecutar

```bash
# Instalar dependencias
npm install

# Solo el frontend (Vite dev server en :5173)
npm run dev

# Solo el BFF server (Express en :3001)
npm run dev:bff

# Ambos simultáneamente
npm run dev:all

# Build de producción
npm run build
```

El frontend se conecta al BFF a través del proxy configurado en `vite.config.js`, que redirige `/api` a `http://localhost:3001`.
