# 41 — Observabilidad en React

Módulo educativo sobre observabilidad, monitoreo y tracking de errores en aplicaciones React enterprise.

## ¿Qué es la observabilidad?

La observabilidad es la capacidad de entender el estado interno de un sistema a partir de los datos que produce. En aplicaciones web, se apoya en **tres pilares**:

### Logs

Los **logs** son registros textuales de eventos que ocurren en la aplicación. Cada entrada incluye un timestamp, un nivel de severidad, un mensaje y metadatos adicionales.

```jsx
import { logger } from '../lib/logger';

logger.info('Usuario inició sesión', { userId: 123 }, 'Auth');
logger.error('Error al cargar datos', { status: 500 }, 'API');
```

**Buenas prácticas:**
- Usa **logging estructurado** (no `console.log` plano): incluye timestamp, nivel, componente y datos.
- Define niveles claros: DEBUG (desarrollo), INFO (eventos normales), WARN (problemático pero no crítico), ERROR (fallo real).
- No loguees información sensible (contraseñas, tokens, datos personales).

### Métricas

Las **métricas** son valores numéricos agregados que miden el rendimiento y la salud del sistema.

```jsx
import { onCLS, onLCP, onFID } from 'web-vitals';

onCLS(console.log);
onLCP(console.log);
onFID(console.log);
```

### Trazas (Traces)

Una **traza** representa el recorrido completo de una solicitud a través del sistema. Está compuesta por **spans** (unidades de trabajo individuales). OpenTelemetry es el estándar abierto para instrumentación de trazas.

```jsx
import * as Sentry from '@sentry/react';

Sentry.startSpan({ op: 'fetch', name: 'Cargar usuarios' }, async (span) => {
  const data = await fetch('/api/users');
  span.setAttribute('users.count', data.length);
});
```

## Sentry

Sentry es una plataforma de monitoreo de errores y rendimiento. Proporciona:

- **Error Tracking**: Captura automática de excepciones con stack traces y contexto.
- **Performance Monitoring**: Trazas de rendimiento con spans y medición de transacciones.
- **Replay**: Grabación de la sesión del usuario para depurar errores paso a paso.

### Configuración

```jsx
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration(),
  ],
  tracesSampleRate: 1.0,
});
```

### ErrorBoundary

```jsx
import * as Sentry from '@sentry/react';

function App() {
  return (
    <Sentry.ErrorBoundary fallback={<h2>Error inesperado</h2>}>
      <Router />
    </Sentry.ErrorBoundary>
  );
}
```

### Captura manual

```jsx
import * as Sentry from '@sentry/react';

try {
  await fetch('/api/riesgoso');
} catch (err) {
  Sentry.captureException(err);
}
```

## OpenTelemetry

OpenTelemetry (OTel) es el estándar abierto para observabilidad. Define:

- **Trazas (Traces)**: Recorrido de una solicitud a través del sistema.
- **Spans**: Cada operación individual dentro de una traza.
- **Context Propagation**: Transmisión del contexto de una traza entre procesos.
- **Métricas**: Mediciones numéricas agregadas.
- **Logs**: Registros de eventos con contexto de traza.

Concepts clave:

```jsx
// Inicio de un span
const span = tracer.startSpan('nombre-de-operacion');

// Context propagation
const ctx = trace.setSpan(context.active(), span);

// Cierre del span
span.end();
```

## Web Vitals

Las **Web Vitals** son métricas estandarizadas por Google que miden la experiencia real del usuario:

| Métrica | Nombre | Mide | Bueno | Regular | Malo |
|---------|--------|------|-------|---------|------|
| **CLS** | Cumulative Layout Shift | Estabilidad visual | ≤ 0.1 | ≤ 0.25 | > 0.25 |
| **LCP** | Largest Contentful Paint | Velocidad de carga | ≤ 2500ms | ≤ 4000ms | > 4000ms |
| **FID** | First Input Delay | Interactividad | ≤ 100ms | ≤ 300ms | > 300ms |
| **FCP** | First Contentful Paint | Primer pintado | ≤ 1800ms | ≤ 3000ms | > 3000ms |
| **TTFB** | Time to First Byte | Respuesta del servidor | ≤ 800ms | ≤ 1800ms | > 1800ms |

### Recolección

```jsx
import { onCLS, onLCP, onFID, onFCP, onTTFB } from 'web-vitals';

function report(metric) {
  console.log(`${metric.name}: ${metric.value}`);
}

onCLS(report);
onLCP(report);
onFID(report);
onFCP(report);
onTTFB(report);
```

### Mejora

- **CLS**: Asigna dimensiones fijas a imágenes y contenedores dinámicos.
- **LCP**: Optimiza imágenes, precarga recursos críticos, minimiza bloqueo de renderizado.
- **FID/INP**: Divide el JS en chunks, evita tareas largas en el hilo principal.
- **FCP**: Elimina CSS/JS que bloqueen el renderizado, usa server-side rendering.
- **TTFB**: Usa CDN, caching, optimiza consultas a base de datos.

## Proyecto: Dashboard de Observabilidad

El proyecto incluido en este módulo es un dashboard interactivo que:

1. **Simula errores** con 4 mecanismos distintos (React error, promise rejection, API error, captura manual con Sentry).
2. **Monitorea Web Vitals** en tiempo real usando la librería `web-vitals`.
3. **Registra logs estructurados** con un buffer en memoria consultable desde la UI.
4. **Visualiza métricas** en un dashboard con tarjetas y codificación por colores.

### Estructura

```
41-observability/
├── src/
│   ├── main.jsx              # Entry point (Sentry init, Web Vitals, error handlers)
│   ├── App.jsx               # Router principal
│   ├── App.css               # Estilos (tema oscuro)
│   ├── lib/
│   │   ├── logger.js         # Logger estructurado con buffer en memoria
│   │   └── webVitals.js      # Utilidad de monitoreo de Web Vitals
│   ├── pages/
│   │   ├── HomePage.jsx      # Landing page con explicación de conceptos
│   │   ├── ErrorDemo.jsx     # Simulación de errores
│   │   ├── MonitorDashboard.jsx  # Dashboard de monitoreo
│   │   ├── VitalsPage.jsx    # Detalle de Web Vitals
│   │   └── LogsPage.jsx      # Visor de logs con filtros
│   └── components/
│       └── Navbar.jsx        # Barra de navegación
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

### Cómo ejecutar

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build
npm run preview
```

## Ejercicios

### Ejercicio 1: Ampliar el Logger

Añade un nuevo nivel `FATAL` al logger con prioridad máxima. Debe mostrar el mensaje en rojo intenso con fondo rojo en la consola y almacenarse en el buffer con nivel `FATAL`.

**Pistas:**
- Añade `FATAL: 4` al objeto `LOG_LEVELS`.
- Crea un estilo `FATAL` con `background: #dc3545; color: white; font-weight: bold;`.
- Añade un método `fatal()` similar a `error()`.
- En `LogsPage.jsx`, añade `FATAL` al array `LEVELS`.

### Ejercicio 2: Persistencia de Logs

Modifica el logger para que persista los logs en `localStorage` además del buffer en memoria. Al recargar la página, los logs deben restaurarse desde `localStorage`.

**Pistas:**
- Al hacer `push()`, escribe también a `localStorage.setItem('app_logs', JSON.stringify(logBuffer))`.
- Al iniciar el logger, lee de `localStorage.getItem('app_logs')`.
- Limita a 100 entradas también en localStorage.
- Al hacer `clearLogs()`, borra también `localStorage`.

### Ejercicio 3: Enviar Web Vitals al Servidor

Implementa un endpoint simulado que reciba las métricas Web Vitals. Modifica `reportVital` en `webVitals.js` para hacer un `fetch POST` a `VITE_API_URL + '/metrics'` con las métricas.

Luego crea un pequeño servidor Node.js con Express que reciba y almacene las métricas:

```js
import express from 'express';
const app = express();
app.use(express.json());

const metrics = [];

app.post('/api/metrics', (req, res) => {
  metrics.push(req.body);
  console.log('Metric received:', req.body);
  res.json({ ok: true });
});

app.get('/api/metrics', (req, res) => {
  res.json(metrics);
});

app.listen(3001, () => console.log('Monitor listening on 3001'));
```

### Ejercicio 4: ErrorBoundary Personalizado

Crea un componente `ErrorBoundary` personalizado (sin usar el de Sentry) que:

1. Capture errores con `componentDidCatch` (o `getDerivedStateFromError`).
2. Muestre un fallback UI estilizado.
3. Almacene el error en el logger.
4. Tenga un botón "Reintentar" que resetee el estado.

**Pistas:**
- Usa el `logger.error()` para registrar el error.
- El estado debe tener `{ hasError: boolean, error: Error | null }`.
- El botón "Reintentar" debe hacer `setState({ hasError: false, error: null })`.

### Ejercicio 5: Monitor de Rendimiento de Componentes

Crea un HOC (Higher-Order Component) `withPerformanceTracking` que mida el tiempo de renderizado de cualquier componente y lo registre en el logger.

```jsx
function withPerformanceTracking(WrappedComponent, componentName) {
  return function TrackedComponent(props) {
    const start = performance.now();
    const result = <WrappedComponent {...props} />;
    const end = performance.now();
    logger.info(`Renderizado: ${componentName}`, { duration: end - start }, 'Performance');
    return result;
  };
}
```

**Pistas:**
- Usa `useRef` y `useEffect` para medir correctamente (no midas en el render directo, usa el efecto que corre después del pintado).
- El HOC debe loguear la duración en ms.
- Envuelve al menos dos componentes (ej. `MonitorDashboard` y `VitalsPage`) con este HOC.

## Licencia

MIT
