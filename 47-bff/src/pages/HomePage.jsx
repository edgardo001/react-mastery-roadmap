export default function HomePage() {
  return (
    <div className="page">
      <h1>Backend for Frontend (BFF)</h1>

      <section className="card">
        <h2>¿Qué es BFF?</h2>
        <p>
          El patrón <strong>Backend for Frontend (BFF)</strong> consiste en crear
          una capa de servidor intermedia dedicada exclusivamente a un frontend
          específico. En lugar de que el frontend React se comunique directamente
          con múltiples microservicios, toda la comunicación pasa por un BFF
          que orquesta, transforma y agrega los datos necesarios.
        </p>
      </section>

      <section className="card">
        <h2>Arquitectura</h2>
        <pre className="diagram">{`
  +-------------+       +-------------+       +------------------+
  |   React     | ----> |   BFF       | ----> |  Microservicio   |
  |   Frontend  |       |   Express   |       |  de Usuarios     |
  +-------------+       +-------------+       +------------------+
         |                     |
         |                     +-----> +----------------------+
         |                     |       |  Microservicio de    |
         |                     +-----> |  Órdenes             |
         |                     |       +----------------------+
         |                     |
         |                     +-----> +----------------------+
         |                             |  Microservicio de    |
         |                             |  Productos           |
         |                             +----------------------+
         |
    SIN BFF (incorrecto):
    React -> Usuarios API
    React -> Órdenes API   (3 peticiones, lógica en cliente,
    React -> Productos API  expone toda la arquitectura interna)
        `}</pre>
      </section>

      <section className="card">
        <h2>BFF vs API Gateway vs Llamada Directa</h2>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Característica</th>
              <th>Llamada Directa</th>
              <th>API Gateway</th>
              <th>BFF</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Propósito</td>
              <td>Comunicación directa</td>
              <td>Puerta de entrada genérica</td>
              <td>Backend dedicado al frontend</td>
            </tr>
            <tr>
              <td>Agregación</td>
              <td>Del lado del cliente</td>
              <td>Limitada / genérica</td>
              <td>Especializada por frontend</td>
            </tr>
            <tr>
              <td>Seguridad</td>
              <td>Expone API interna</td>
              <td>Centralizada</td>
              <td>Oculta servicios internos</td>
            </tr>
            <tr>
              <td>Payload</td>
              <td>Todo o nada</td>
              <td>Transformación simple</td>
              <td>Transformación a medida</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Beneficios Clave</h2>
        <ul>
          <li><strong>Ocultar servicios internos:</strong> El frontend nunca conoce la topología de microservicios.</li>
          <li><strong>Reducir payload:</strong> El BFF filtra campos sensibles y devuelve solo lo necesario.</li>
          <li><strong>Transformar datos:</strong> Convierte formatos internos a lo que el frontend necesita.</li>
          <li><strong>Manejar autenticación:</strong> Cookies HttpOnly, tokens manejados del lado del servidor.</li>
          <li><strong>Agregación:</strong> El BFF combina múltiples respuestas en una sola llamada.</li>
        </ul>
      </section>

      <section className="card">
        <h2>Ejemplo: Agregación en el BFF</h2>
        <p>Este proyecto simula 3 microservicios internos. El BFF los orquesta:</p>
        <pre className="code">{`// El frontend hace UNA sola llamada:
GET /api/bff/dashboard

// El BFF internamente llama a 3 servicios:
const [users, orders, products] = await Promise.all([
  getUsers(),
  getOrders(),
  getProducts()
]);

// Agrega y transforma:
res.json({
  totalUsers: users.length,
  totalOrders: orders.length,
  recentOrders: orders.slice(0, 5).map(o => ({
    id: o.id,
    product: products.find(p => p.id === o.productId).name,
    status: o.status
  })),
  topProducts: /* calculado de órdenes */
});`}</pre>
      </section>

      <section className="card">
        <h2>Autenticación con Cookies HttpOnly</h2>
        <p>El BFF maneja sesiones con cookies que el frontend nunca toca:</p>
        <pre className="code">{`// Login - BFF setea la cookie
app.post('/api/bff/auth/login', (req, res) => {
  res.cookie('session', token, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 24 * 60 * 60 * 1000
  });
  res.json({ ok: true });
});

// El frontend solo incluye credenciales
axios.post('/api/bff/auth/login', creds, {
  withCredentials: true
});`}</pre>
      </section>

      <section className="card">
        <h2>Rate Limiting en el BFF</h2>
        <p>Protegemos el BFF con límite de peticiones:</p>
        <pre className="code">{`import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Demasiadas solicitudes' }
});

app.use('/api/bff', limiter);`}</pre>
      </section>

      <section className="card exercise-card">
        <h2>Ejercicios Prácticos</h2>
        <ol>
          <li><strong>Agregar un nuevo microservicio:</strong> Crea un mock de "pagos" y agrégalo al dashboard del BFF.</li>
          <li><strong>Filtros avanzados:</strong> Añade un endpoint <code>/api/bff/orders?dateFrom=2026-05-01</code> que filtre del lado del BFF.</li>
          <li><strong>Cacheo:</strong> Implementa un caché simple en memoria en el BFF para reducir llamadas a los mocks.</li>
          <li><strong>WebSocket:</strong> Agrega un endpoint SSE en el BFF que empuje actualizaciones al dashboard.</li>
          <li><strong>Despliegue:</strong> Crea un Dockerfile para el BFF y otro para el frontend con Nginx.</li>
        </ol>
      </section>
    </div>
  );
}
