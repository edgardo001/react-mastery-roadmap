# 55 - Colaboración en Tiempo Real con CRDTs y Y.js

Editor colaborativo de Markdown con sincronización en tiempo real, cursores multiusuario y vista previa en vivo.

---

## ¿Qué son los CRDTs?

**CRDT** (Conflict-Free Replicated Data Type) son estructuras de datos que permiten que múltiples réplicas sean editadas de forma independiente y concurrente, y que luego converjan automáticamente al mismo estado final sin necesidad de un coordinador central.

### Características fundamentales

- **Disponibilidad**: cada réplica puede ser editada sin conexión
- **Convergencia**: todas las réplicas terminan en el mismo estado
- **Sin conflictos**: no hay conflictos que resolver porque la estructura de datos los evita por diseño
- **Operaciones conmutativas**: el orden de las operaciones no afecta el resultado final

### ¿Cómo funcionan internamente?

Los CRDTs asignan un **identificador único** a cada carácter (o elemento). Cuando dos usuarios insertan texto simultáneamente, Y.js usa un algoritmo que ordena estos identificadores de manera determinista. Cada posición en el documento tiene un identificador compuesto por `(clientID, lamport_clock)` que garantiza un orden total único.

```
Usuario A inserta "Hola" en posición 3
Usuario B inserta "Mundo" en posición 3

Y.js reconcilia:
  - A: (id: 0, clock: 100) → "Hola"
  - B: (id: 1, clock: 100) → "Mundo"

Resultado: "HolaMundo" o "MundoHola" (determinista según clientID)
```

---

## Y.js

Y.js es la implementación CRDT más popular y madura para el navegador. Proporciona tipos de datos compartidos que se comportan como sus contrapartes nativas pero sincronizadas.

### Y.Doc

El documento raíz que contiene todos los tipos compartidos. Es el punto de entrada para cualquier aplicación Y.js.

```js
import * as Y from 'yjs';

const doc = new Y.Doc();
const yText = doc.getText('content');
const yArray = doc.getArray('comments');
const yMap = doc.getMap('metadata');
```

### Y.Text

Tipo de dato para texto colaborativo. Sincroniza caracteres individualmente y soporta formato enriquecido (atributos).

```js
const yText = doc.getText('content');

yText.insert(0, 'Hola mundo');
yText.delete(0, 5); // elimina "Hola "
yText.format(0, 4, { bold: true }); // formato

yText.observe((event) => {
  console.log('Cambio detectado:', event.delta);
});
```

### Y.Array

Array compartido que sincroniza elementos entre réplicas.

```js
const comments = doc.getArray('comments');

comments.push(['Primer comentario']);
comments.observe((event) => {
  event.changes.delta.forEach((delta) => {
    if (delta.insert) console.log('Insertado:', delta.insert);
    if (delta.delete) console.log('Eliminados:', delta.delete);
  });
});
```

### Y.Map

Mapa clave-valor compartido para metadatos y estado.

```js
const meta = doc.getMap('metadata');

meta.set('title', 'Documento 1');
meta.set('author', 'Ana');
meta.observe((event) => {
  event.keysChanged.forEach((key) => {
    console.log(`Cambio en ${key}:`, meta.get(key));
  });
});
```

### Y.XmlFragment

Fragmento XML para estructuras jerárquicas (proseMirror, editor rich text).

```js
const xml = doc.getXmlFragment('prose');
const paragraph = new Y.XmlElement('paragraph');
xml.insertAfter(xml.firstChild, [paragraph]);
```

---

## WebSocket Provider (y-websocket)

El provider WebSocket conecta un Y.Doc local con el servidor y-websocket que sincroniza los cambios entre todos los clientes.

```js
import { WebsocketProvider } from 'y-websocket';

const doc = new Y.Doc();
const provider = new WebsocketProvider(
  'ws://localhost:1234',
  'mi-sala',
  doc,
  { connect: true }
);

provider.on('status', (event) => {
  console.log('Estado:', event.status); // 'connected' | 'disconnected' | 'connecting'
});
```

### y-webrtc (alternativa peer-to-peer)

Para aplicaciones sin servidor, Y.js también soporta WebRTC para conexiones peer-to-peer. Esto elimina la necesidad de un servidor WebSocket pero requiere un signaling server.

```js
import { WebrtcProvider } from 'y-webrtc';

const provider = new WebrtcProvider('mi-sala', doc, {
  signaling: ['ws://localhost:4444'],
});
```

---

## Awareness

Awareness es el protocolo de **información efímera** que comparte estado temporal entre usuarios: posición del cursor, selección de texto, nombre, color, etc. No persiste en el documento.

```js
// Establecer estado local
provider.awareness.setLocalStateField('user', {
  name: 'Ana',
  color: '#6366f1',
});

// Actualizar cursor
document.addEventListener('mousemove', (e) => {
  provider.awareness.setLocalStateField('cursor', {
    x: e.clientX,
    y: e.clientY,
  });
});

// Escuchar cambios de awareness
provider.awareness.on('change', () => {
  const states = provider.awareness.getStates();
  states.forEach((state, clientId) => {
    console.log(`Usuario ${state.user?.name}:`, state.cursor);
  });
});

// Detectar cuando un usuario se desconecta
provider.awareness.on('change', ({ added, removed, updated }) => {
  removed.forEach((clientId) => {
    console.log(`Usuario ${clientId} desconectado`);
  });
});
```

---

## OT vs CRDT

| Característica | Operational Transform (OT) | CRDT |
|---|---|---|
| **Arquitectura** | Requiere servidor central como autoridad | Peer-to-peer o servidor opcional |
| **Ordenamiento** | Necesita ordenamiento global de operaciones | Cada réplica es independiente |
| **Latencia** | Mayor latencia por round-trip al servidor | Opera localmente, sincroniza después |
| **Offline** | No soporta edición offline | Soporta edición offline completa |
| **Complejidad** | Algoritmos complejos (transformación de operaciones) | Modelo matemático más simple |
| **Escalabilidad** | Limitada por el servidor central | Altamente escalable |
| **Ejemplos** | Google Docs, Etherpad | Y.js, automerge, delta-crdts |

### ¿Por qué ganaron los CRDTs?

1. **Disponibilidad local**: las ediciones se aplican instantáneamente en el cliente sin esperar confirmación del servidor
2. **Offline-first**: funcionan sin conexión y sincronizan cuando se restablece la conexión
3. **Simplicidad conceptual**: no requieren transformación de operaciones
4. **Convergencia garantizada**: propiedades matemáticas que aseguran que todas las réplicas convergen
5. **Escalabilidad horizontal**: se pueden añadir más servidores sin modificar la lógica central

Los CRDTs resolvieron el problema fundamental de la edición colaborativa: **cómo aplicar la misma operación en diferentes órdenes y obtener el mismo resultado**.

---

## Undo/Redo con Y.UndoManager

Y.js proporciona `Y.UndoManager` que maneja correctamente deshacer/rehacer en entornos colaborativos, ignorando cambios de otros usuarios.

```js
import { UndoManager } from 'yjs';

const yText = doc.getText('content');
const undoManager = new UndoManager(yText, {
  trackedOrigins: new Set(['local']), // solo rastrea cambios locales
  captureTimeout: 500,
});

// Deshacer
undoManager.undo();

// Rehacer
undoManager.redo();

// Escuchar eventos
undoManager.on('stack-item-added', () => {
  console.log('Nueva acción para deshacer');
});

undoManager.on('stack-item-popped', () => {
  console.log('Acción deshecha');
});
```

---

## Persistencia

### Browser: y-indexeddb

Almacena el documento Y.js en IndexedDB para persistencia local en el navegador.

```bash
npm install y-indexeddb
```

```js
import { IndexeddbPersistence } from 'y-indexeddb';

const indexeddb = new IndexeddbPersistence('mi-documento', doc);

indexeddb.on('synced', () => {
  console.log('Documento cargado desde IndexedDB');
});

indexeddb.on('update', () => {
  console.log('Cambio persistido en IndexedDB');
});
```

### Servidor: y-leveldb

Persiste los documentos en disco usando LevelDB en el servidor.

```bash
npm install y-leveldb
```

```js
import { LeveldbPersistence } from 'y-leveldb';
import * as Y from 'yjs';

const persistence = new LeveldbPersistence('./.y-leveldb');

// Guardar actualización
const update = Y.encodeStateAsUpdate(doc);
persistence.storeUpdate('mi-doc', update);

// Cargar documento
const persistedDoc = await persistence.getYDoc('mi-doc');
Y.applyUpdate(doc, Y.encodeStateAsUpdate(persistedDoc));
```

---

## Resolución de Conflictos

Y.js maneja conflictos mediante un **sistema de ordenamiento basado en identificadores únicos**:

1. **Cada carácter tiene un ID único**: `(clientID, clock)` donde `clientID` identifica al cliente y `clock` es un contador de Lamport
2. **Orden global determinista**: cuando dos caracteres se insertan en la misma posición, se ordenan primero por `clock` y luego por `clientID`
3. **Eliminación con marcadores**: los caracteres eliminados se marcan como "eliminados" en lugar de removerse físicamente, permitiendo que otros clientes que aún no han visto la eliminación no reintroduzcan el carácter

```js
// Internamente, Y.js representa el documento como:
// [{ id: { client: 0, clock: 0 }, content: 'H', deleted: false },
//  { id: { client: 0, clock: 1 }, content: 'o', deleted: false },
//  { id: { client: 0, clock: 2 }, content: 'l', deleted: true },  // eliminado por otro usuario
//  { id: { client: 1, clock: 0 }, content: '!', deleted: false }]

// El orden de inserción no importa, los IDs garantizan consistencia
```

---

## Proyecto: Editor Colaborativo de Markdown

El proyecto incluido en este módulo implementa:

- **Editor en tiempo real**: múltiples usuarios pueden editar el mismo documento Markdown simultáneamente
- **Cursores remotos**: cada usuario ve dónde están editando los demás
- **Vista previa en vivo**: el panel derecho renderiza el Markdown en tiempo real
- **Lista de usuarios**: panel lateral con todos los usuarios conectados
- **Persistencia opcional**: el servidor puede persistir documentos usando y-leveldb

### Arquitectura

```
┌─────────────────────────────────────────────────┐
│                   Cliente A                      │
│  ┌──────────┐   ┌──────────┐   ┌─────────────┐ │
│  │ Y.Doc    │◄──┤ Provider │◄──┤ Awareness   │ │
│  │ (Y.Text) │   │ WebSocket│   │ (cursor,    │ │
│  └──────────┘   └──────────┘   │  nombre)    │ │
│                                └─────────────┘ │
└────────────────┬────────────────────────────────┘
                 │ WebSocket (ws://localhost:1234)
┌────────────────▼────────────────────────────────┐
│          Servidor y-websocket                    │
│  ┌──────────────┐   ┌──────────────────────┐   │
│  │ Sincronización│   │ Persistencia (opcional)│ │
│  │ de estados    │   │ y-leveldb            │   │
│  └──────────────┘   └──────────────────────┘   │
└────────────────┬────────────────────────────────┘
                 │ WebSocket
┌────────────────▼────────────────────────────────┐
│                   Cliente B                      │
│  ┌──────────┐   ┌──────────┐   ┌─────────────┐ │
│  │ Y.Doc    │◄──┤ Provider │◄──┤ Awareness   │ │
│  │ (Y.Text) │   │ WebSocket│   │ (cursor,    │ │
│  └──────────┘   └──────────┘   │  nombre)    │ │
│                                └─────────────┘ │
└─────────────────────────────────────────────────┘
```

### Flujo de datos

1. **Usuario A escribe** → `Y.Text.insert()` actualiza el Y.Doc local
2. **Provider** detecta el cambio, codifica el update y lo envía por WebSocket
3. **Servidor** recibe el update y lo retransmite a todos los demás clientes
4. **Usuario B** recibe el update y lo aplica a su Y.Doc local
5. **useYjsText hook** detecta el cambio en Y.Text y actualiza el estado de React
6. **Editor** re-renderiza mostrando el cambio en tiempo real
7. **Awareness** envía la posición del cursor independientemente del contenido

---

## Ejercicios Prácticos

### Ejercicio 1: Editor con Formato

Añade soporte para formato enriquecido usando `Y.Text.format()`. Implementa botones para negrita, cursiva y tachado que apliquen formato al texto seleccionado.

**Pistas:**
- `yText.format(index, length, { bold: true })`
- Usa `textarea.selectionStart` y `textarea.selectionEnd`
- Almacena atributos en un Y.Map separado llamado `formats`

### Ejercicio 2: Chat en Sala

Implementa un sistema de chat dentro de cada sala de edición. Los mensajes deben persistir en el Y.Array `messages` y aparecer en tiempo real para todos los usuarios.

**Pistas:**
- `doc.getArray('messages')`
- Cada mensaje: `{ user, text, timestamp, color }`
- Renderiza en orden cronológico inverso

### Ejercicio 3: Historial de Cambios

Usa `Y.UndoManager` para implementar un historial de cambios con capacidad de "viajar en el tiempo". Muestra un slider que permite ver el documento en cualquier punto de la historia.

**Pistas:**
- Escucha `stack-item-added` en UndoManager
- Mantén un array de snapshots del estado
- Al mover el slider, aplica la diff entre snapshots

### Ejercicio 4: Cursor con Resaltado de Selección

Mejora el cursor remoto para que muestre el texto seleccionado por otros usuarios (no solo la posición del cursor). Usa la información de `awareness.setLocalStateField('selection', { anchor, head })`.

**Pistas:**
- Comparte `anchor` y `head` del selection en awareness
- Renderiza un `<span>` semitransparente sobre el texto seleccionado
- Calcula la posición basada en el scroll y las coordenadas del textarea

### Ejercicio 5: Editor de Código Colaborativo

Reemplaza el editor Markdown con un editor de código con resaltado de sintaxis. Usa `Y.Text` con `CodeMirror` o un `Monaco Editor` (VS Code) adaptado.

**Pistas:**
- Usa `@codemirror/view` + `y-codemirror.next`
- O usa `@monaco-editor/react` con binding manual a Y.js
- El lenguaje debe ser seleccionable por sala

---

## Cómo Ejecutar

```bash
# 1. Instalar dependencias
cd 55-real-time-collab
npm install

# 2. Iniciar el servidor WebSocket
npm run server

# 3. En otra terminal, iniciar el frontend
npm run dev

# O todo a la vez:
npm run dev:all
```

### Requisitos

- Node.js >= 18
- Navegador moderno con soporte WebSocket

### Puertos

| Servicio | Puerto |
|---|---|
| Frontend (Vite) | 5173 |
| WebSocket Server | 1234 |

### Abrir múltiples usuarios

Para probar la colaboración:
1. Abre `http://localhost:5173` en dos ventanas o pestañas
2. Usa el mismo nombre de sala en ambas
3. Edita el documento en una ventana y observa los cambios en la otra

---

## Estructura del Proyecto

```
55-real-time-collab/
├── index.html              # Entry point HTML
├── package.json            # Dependencias y scripts
├── vite.config.js          # Configuración de Vite
├── .gitignore              # Archivos ignorados
├── README.md               # Esta documentación
├── server/
│   └── index.js            # Servidor WebSocket y-websocket
├── src/
│   ├── main.jsx            # Entry point React
│   ├── App.jsx             # Componente principal con rutas
│   ├── App.css             # Estilos (tema oscuro)
│   ├── lib/
│   │   └── collab.js       # Y.js: createRoom, destroyRoom, getContent
│   ├── hooks/
│   │   ├── useCollab.js    # Hook principal de colaboración
│   │   └── useYjsText.js   # Hook que sincroniza Y.Text con React
│   ├── pages/
│   │   ├── HomePage.jsx    # Selector de sala + explicación CRDT
│   │   ├── EditorPage.jsx  # Editor colaborativo Markdown
│   │   └── CursorDemoPage.jsx  # Demo visual de cursores remotos
│   └── components/
│       ├── Navbar.jsx      # Barra de navegación
│       ├── CursorOverlay.jsx   # Overlay de cursores remotos
│       └── UserList.jsx    # Panel de usuarios conectados
```

---

## Referencias

- [Y.js GitHub](https://github.com/yjs/yjs)
- [y-websocket](https://github.com/yjs/y-websocket)
- [y-webrtc](https://github.com/yjs/y-webrtc)
- [y-leveldb](https://github.com/yjs/y-leveldb)
- [y-indexeddb](https://github.com/yjs/y-indexeddb)
- [CRDT - Wikipedia](https://en.wikipedia.org/wiki/Conflict-free_replicated_data_type)
- [CRDT: The Hard Parts (Martin Kleppmann)](https://www.youtube.com/watch?v=x7drE24geUw)
