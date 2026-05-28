# 49 - Máquinas de Estado con XState

Aprende Máquinas de Estados Finitos (FSM) con XState para flujos de UI empresariales complejos en React.

## ¿Qué es una Máquina de Estados Finitos (FSM)?

Una FSM es un modelo computacional que puede estar en **exactamente un estado** a la vez. Recibe eventos y transiciona a otro estado según reglas definidas.

```
     ┌─────────┐   TIMER    ┌──────────┐   TIMER    ┌──────┐
     │  Green  │ ────────→  │  Yellow  │ ────────→  │ Red  │
     └─────────┘ ←───────────────────────────────────┘
```

**Conceptos clave:**
- **Estado (State):** Situación actual del sistema (e.g., "loading", "authenticated")
- **Transición (Transition):** Cambio de un estado a otro disparado por un evento
- **Evento (Event):** Señal que dispara una transición (e.g., `{ type: "LOGIN" }`)
- **Guardia (Guard):** Condición que debe cumplirse para que una transición ocurra
- **Acción (Action):** Efecto secundario ejecutado al entrar/salir de un estado o durante una transición

## ¿Por qué XState en lugar de useState?

### Problemas con `useState` para flujos complejos:
- Múltiples `useState` se desincronizan
- Imposible saber todos los estados válidos del sistema
- Efectos secundarios ocultos en `useEffect`
- Sin trazabilidad de transiciones
- Testing requiere montar componentes React

### Ventajas de XState:
- Estados explícitos y finitos (solo los definidos existen)
- Transiciones declarativas (el qué, no el cómo)
- Acciones separadas de la lógica de estado
- Diagrama de estados generable automáticamente
- Testing sin React (funciones puras)
- Actores para concurrencia
- Estados jerárquicos (anidados)

## Átomos, Máquinas, Actores y Servicios

XState tiene una arquitectura en capas:

```
┌──────────────────────────────────────┐
│  Átomo (Atom) - Estado simple        │
│  const toggleAtom = atom(false);     │
├──────────────────────────────────────┤
│  Máquina (Machine) - Lógica finita   │
│  setup({...}).createMachine({...});   │
├──────────────────────────────────────┤
│  Actor - Instancia en ejecución      │
│  const [snap, send] = useMachine(m); │
├──────────────────────────────────────┤
│  Servicio (Service) - Invocaciones   │
│  invoke: { src: "fetchUser", ... }   │
└──────────────────────────────────────┘
```

- **Átomo:** Estado simple aislado
- **Máquina:** Define el comportamiento (estados, transiciones, guards)
- **Actor:** Máquina + estado ejecutándose en memoria
- **Servicio:** Tarea asíncrona invocada por la máquina

## Guardias (Conditional Transitions)

Permiten transiciones condicionales basadas en el contexto o el evento:

```js
const machine = setup({
  guards: {
    isAdmin: ({ event }) => event.role === "admin",
    maxRetries: ({ context }) => context.attempts < 3,
  },
}).createMachine({
  initial: "checking",
  states: {
    checking: {
      on: {
        LOGIN: [
          { guard: "isAdmin", target: "adminPanel" },
          { guard: "maxRetries", target: "loading" },
          { target: "locked" }, // fallback
        ],
      },
    },
  },
});
```

## Acciones (Entry, Exit, Transition)

Las acciones se ejecutan en momentos específicos del ciclo de vida:

```
┌──────────────────────────────────────────────┐
│  Estados y sus acciones                      │
│                                              │
│  ┌──────────┐                                │
│  │  loading │  entry: mostrar spinner        │
│  │          │  exit: limpiar formulario      │
│  └──────────┘                                │
│       │                                      │
│       │ SUCCESS (acción de transición)       │
│       ▼                                      │
│  ┌──────────┐                                │
│  │ success  │  entry: mostrar datos          │
│  └──────────┘                                │
└──────────────────────────────────────────────┘
```

```js
entry: { type: "showSpinner" },
exit: { type: "cleanForm" },
on: {
  SUCCESS: {
    target: "success",
    actions: { type: "logSuccess" },
  },
}
```

## Actores e Invocación (spawn, promise actors)

XState puede invocar promesas, callbacks, y otros actores:

```js
const submitOrder = async ({ context }) => {
  await new Promise(r => setTimeout(r, 2000));
  return { orderId: "ORD-123" };
};

const machine = setup({
  actors: { submitOrderActor: submitOrder },
}).createMachine({
  initial: "idle",
  states: {
    processing: {
      invoke: {
        src: "submitOrderActor",
        onDone: "success",
        onError: "failed",
      },
    },
  },
});
```

## Diagramas de Estado y Estados Jerárquicos

XState soporta estados anidados (compuestos):

```
┌─────────────────────────────────────┐
│  checkout                           │
│  ┌─────────┐                        │
│  │  cart   │──NEXT─────────────────→│
│  └─────────┘                        │
│  ┌──────────────────┐               │
│  │  shipping        │ ←──BACK──     │
│  │  ┌───────────┐   │              │
│  │  │ editing   │   │              │
│  │  │ submitted │   │              │
│  │  │ validErr  │   │              │
│  │  └───────────┘   │              │
│  └──────────────────┘              │
│  ┌─────────────────────┐           │
│  │  payment            │           │
│  │  ┌───────────┐      │           │
│  │  │ idle      │      │           │
│  │  │ processing│      │           │
│  │  │ failed    │      │           │
│  │  └───────────┘      │           │
│  └─────────────────────┘           │
│  ┌──────────┐                      │
│  │  review  │──CONFIRM→            │
│  └──────────┘                      │
│  ┌──────────────┐                  │
│  │ confirmation │                  │
│  └──────────────┘                  │
└─────────────────────────────────────┘
```

## Testing de Máquinas de Estado

Las máquinas XState son funciones puras → testing sencillo:

```js
test("transiciona correctamente", () => {
  const machine = createMachine(...);
  const nextState = machine.transition(
    machine.initialState,
    { type: "LOGIN" }
  );
  expect(nextState.value).toBe("loading");
});

test("guards funcionan", () => {
  const state = machine.resolveState(machine.initialState);
  const result = machine.transition(state, {
    type: "LOGIN", username: "admin", password: "wrong",
  });
  expect(result.value).toBe("error");
});
```

**Ventajas:**
- Sin mocking de React
- Sin renders
- Rápido y determinista

## Comparativa: useState vs useReducer vs XState

| Característica | useState | useReducer | XState |
|---|---|---|---|
| Estados explícitos | ✗ | ✗ | ✓ |
| Transiciones declarativas | ✗ | ✗ | ✓ |
| Guardias | ✗ (if/else) | ✗ (if/else) | ✓ |
| Estados jerárquicos | ✗ | ✗ | ✓ |
| Visualización | ✗ | ✗ | ✓ |
| Testing sin React | ✗ | ✗ | ✓ |
| Actores/concurrencia | ✗ | ✗ | ✓ |

## Proyecto: Checkout Wizard Multi-paso

El proyecto principal es un asistente de compra completo de 5 pasos:

```
Carrito → Envío → Pago → Revisar → Confirmación
```

- Cada paso es un estado de la máquina
- Envío y Pago tienen sub-estados (anidados)
- Guardias validan formularios antes de avanzar
- El pago invoca un servicio asíncrono (actor)
- Se puede retroceder y cancelar en cualquier momento
- El contexto mantiene todos los datos del pedido

## Ejercicios Prácticos

1. **Semáforo peatonal:** Añade un estado "flashing" intermitente y un evento PEDESTRIAN_BUTTON al semáforo
2. **Auth con 2FA:** Añade un sub-estado "twoFactor" entre loading y authenticated que requiera un código
3. **Checkout con descuento:** Añade un estado "coupon" después de cart donde se aplique un cupón al contexto
4. **Dashboard con pestañas:** Crea una máquina para pestañas (resumen, gráficos, tabla) con lazy-loading
5. **Editor con persistencia:** Guarda el contexto en localStorage en cada transición y recupéralo al iniciar

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abre http://localhost:5173

### Rutas

| Ruta | Descripción |
|---|---|
| `/` | Página principal con conceptos y ejercicios |
| `/traffic-light` | Demo de semáforo (máquina simple) |
| `/auth-flow` | Demo de autenticación (guards + contexto) |
| `/checkout` | Checkout wizard (estados jerárquicos + actores) |

## Estructura del proyecto

```
49-xstate/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── StepIndicator.jsx
    │   └── StateVisualizer.jsx
    ├── machines/
    │   ├── trafficLightMachine.js
    │   ├── authMachine.js
    │   └── checkoutMachine.js
    └── pages/
        ├── HomePage.jsx
        ├── TrafficLightPage.jsx
        ├── AuthFlowPage.jsx
        └── CheckoutPage.jsx
```
