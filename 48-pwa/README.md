# 48 - PWA (Progressive Web Apps)

Aplicación de notas offline-first con React 19, Vite 6, Service Workers, IndexedDB y notificaciones push.

---

## ¿Qué es una PWA?

Una **Progressive Web App (PWA)** es una aplicación web que utiliza tecnologías modernas para ofrecer una experiencia similar a una app nativa. Las PWAs se caracterizan por tres pilares fundamentales:

### 1. Offline (Funciona sin conexión)
Gracias al **Service Worker**, la app puede cachear recursos y datos para que sigan funcionando cuando no hay internet.

### 2. Instalable (Add to Home Screen)
Mediante el **Web App Manifest**, el navegador permite instalar la app en el dispositivo, añadiéndola a la pantalla de inicio con su propio icono y ventana independiente.

### 3. Push Notifications
Las PWAs pueden recibir notificaciones push del servidor incluso cuando la app no está abierta, usando la **Push API** y **Notification API**.

---

## Service Worker

El Service Worker es un script que el navegador ejecuta en segundo plano, independiente de la página web. Actúa como un proxy de red programable.

### Ciclo de vida

```
Instalación → Activación → Fetch (eventos)
```

#### Install
```js
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('mi-cache-v1').then((cache) => {
      return cache.addAll(['/', '/index.html', '/app.js']);
    })
  );
});
```
- Se dispara cuando el navegador descarga el SW por primera vez o cuando hay una nueva versión.
- Es el momento ideal para **precargar recursos** (app shell).

#### Activate
```js
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((k) => k !== 'mi-cache-v2')
            .map((k) => caches.delete(k))
      );
    })
  );
});
```
- Se dispara después de install.
- Se usa para **limpiar caches antiguas** y tomar control de los clientes.

#### Fetch
```js
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});
```
- Se dispara en cada petición de red.
- Permite interceptar, modificar o responder desde caché.

---

## Estrategias de Caché

### Cache First (Primero caché)
```js
event.respondWith(
  caches.match(request).then((cached) => {
    return cached || fetch(request).then((res) => {
      return caches.open('dynamic').then((cache) => {
        cache.put(request, res.clone());
        return res;
      });
    });
  })
);
```
**Ideal para**: assets estáticos (CSS, JS, imágenes, fuentes). Rápido, pero puede servir contenido desactualizado.

### Network First (Primero red)
```js
event.respondWith(
  fetch(request).then((res) => {
    return caches.open('dynamic').then((cache) => {
      cache.put(request, res.clone());
      return res;
    });
  }).catch(() => caches.match(request))
);
```
**Ideal para**: datos que necesitan estar actualizados (API calls). Usa la red primero, cae a caché si offline.

### Stale-While-Revalidate (Desactualizado con revalidación)
```js
event.respondWith(
  caches.match(request).then((cached) => {
    const fetchPromise = fetch(request).then((res) => {
      return caches.open('dynamic').then((cache) => {
        cache.put(request, res.clone());
        return res;
      });
    });
    return cached || fetchPromise;
  })
);
```
**Ideal para**: navegación y contenido que puede mostrar versión anterior mientras se actualiza en segundo plano.

### Network Only (Solo red)
```js
event.respondWith(fetch(request));
```
**Ideal para**: peticiones que siempre deben ir a red (pagos, formularios sensibles).

---

## Web App Manifest

El manifest.json es un archivo JSON que describe la aplicación y cómo debe comportarse al ser instalada.

```json
{
  "name": "Notas PWA",
  "short_name": "Notas",
  "description": "App de notas offline-first",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0f172a",
  "theme_color": "#6366f1",
  "orientation": "portrait",
  "icons": [
    { "src": "/icon-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512x512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

### Propiedades clave

| Propiedad | Descripción |
|-----------|-------------|
| `name` | Nombre completo de la app |
| `short_name` | Nombre corto (espacio limitado en el icono) |
| `start_url` | URL que se abre al iniciar la app |
| `display` | `fullscreen`, `standalone`, `minimal-ui`, `browser` |
| `theme_color` | Color de la barra de herramientas |
| `background_color` | Color de fondo de la pantalla de splash |
| `icons` | Array de iconos en distintos tamaños |

---

## IndexedDB

IndexedDB es una base de datos NoSQL del lado del cliente, ideal para almacenar grandes cantidades de datos estructurados.

### Con idb (librería promisificada)

```js
import { openDB } from 'idb';

const db = await openDB('mi-db', 1, {
  upgrade(db) {
    const store = db.createObjectStore('notas', {
      keyPath: 'id',
      autoIncrement: true,
    });
    store.createIndex('fecha', 'fecha');
  },
});

// CRUD
await db.add('notas', { titulo: 'Ejemplo', contenido: '...' });
const nota = await db.get('notas', 1);
const todas = await db.getAll('notas');
await db.put('notas', { id: 1, titulo: 'Actualizado' });
await db.delete('notas', 1);
```

IndexedDB es **persistente**, **asíncrono** y tiene **mucho más espacio** que localStorage (hasta cientos de MB).

---

## Push Notifications

### Flujo de notificaciones push

1. El usuario **concede permiso** con `Notification.requestPermission()`
2. La app se **suscribe al push service** del navegador
3. El servidor envía una notificación push
4. El Service Worker la recibe y muestra la notificación

```js
// Solicitar permiso
const permiso = await Notification.requestPermission();

// Suscribirse (necesita VAPID keys en el servidor)
const subscription = await registration.pushManager.subscribe({
  userVisibleOnly: true,
  applicationServerKey: '...',
});

// En el Service Worker (sw.js)
self.addEventListener('push', (event) => {
  const data = event.data.json();
  self.registration.showNotification(data.title, {
    body: data.body,
    icon: '/icon-192x192.png',
  });
});
```

---

## Lighthouse PWA Audit Checklist

Google Lighthouse evalúa las PWAs con estos criterios:

### 🔴 Requerido
- ✅ Responde con 200 offline (Service Worker)
- ✅ Registra un Service Worker
- ✅ Tiene manifest.json válido
- ✅ Redirige HTTP a HTTPS
- ✅ Se ve bien en móvil

### 🟡 Recomendado
- ✅ Tiempo de carga rápido en red 3G
- ✅ Tiene meta viewport
- ✅ El contenido no se desborda
- ✅ Los enlaces son auditablemente distintos
- ✅ Usa icono de 192px
- ✅ Usa icono de 512px
- ✅ theme-color meta tag
- ✅ La pantalla de splash se ve bien
- ✅ Los botones/taps tienen tamaño adecuado

---

## Proyecto: Notas PWA

Una app de notas que funciona completamente offline:

- **IndexedDB** para almacenar notas
- **Service Worker** con estrategia Stale-While-Revalidate
- **Cache First** para assets estáticos
- **Manifest** para instalación
- **Notificaciones push** (vía Notification API)
- **Auto-guardado** con debounce
- **Interfaz responsive** con diseño mobile-first
- **Indicador** de estado online/offline
- **Sincronización** pendiente detectable

---

## Ejercicios Prácticos

### Ejercicio 1: Background Sync
Implementa `navigator.serviceWorker.ready.then(reg => reg.sync.register('sync-notes'))` para sincronizar notas automáticamente cuando se recupere la conexión.

### Ejercicio 2: Exportar notas
Añade un botón en Settings que exporte todas las notas a un archivo JSON usando `Blob` y `URL.createObjectURL`.

### Ejercicio 3: Tema claro/oscuro
Añade un toggle de tema en Settings que cambie las variables CSS y guarde la preferencia en localStorage.

### Ejercicio 4: Categorías
Añade un campo "categoría" a las notas y permite filtrar en la lista de notas. Almacena las categorías en un segundo object store de IndexedDB.

### Ejercicio 5: Recordatorios
Usa la Notification API para crear un recordatorio desde una nota. Añade un campo "recordatorio" (fecha/hora) y muestra una notificación cuando llegue la hora, incluso con la app cerrada (usando el Service Worker y `setTimeout` con `clients.matchAll`).

---

## Cómo ejecutar

```bash
# Instalar dependencias
npm install

# Desarrollo (hot reload)
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run preview
```

El build de producción con `vite-plugin-pwa` genera automáticamente el Service Worker y los precaches necesarios para que la app funcione offline.

---

## Estructura del proyecto

```
48-pwa/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
├── public/
│   ├── manifest.json
│   ├── sw.js
│   ├── icon-192x192.svg
│   └── icon-512x512.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── lib/
    │   └── db.js
    ├── hooks/
    │   └── useOnlineStatus.js
    ├── pages/
    │   ├── NotesListPage.jsx
    │   ├── NoteEditorPage.jsx
    │   ├── OfflinePage.jsx
    │   └── SettingsPage.jsx
    └── components/
        ├── Navbar.jsx
        ├── InstallPrompt.jsx
        └── UpdatePrompt.jsx
```
