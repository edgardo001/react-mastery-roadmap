import { Link } from "react-router-dom";

const codeExamples = [
  {
    title: "useState vs useReducer vs XState",
    content: `// useState - simple but grows chaotically
const [status, setStatus] = useState("idle");
const [error, setError] = useState(null);
// 5+ booleans = impossible to reason about

// useReducer - better but still imperative
function reducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return { ...state, status: "loading" };
    // No guards, no hierarchy, no visualization
  }
}

// XState - declarative, visual, testable
const machine = setup({...}).createMachine({
  initial: "idle",
  states: {
    idle: { on: { LOAD: "loading" } },
    loading: {
      on: { SUCCESS: "success", FAIL: "error" },
    },
    success: {},
    error: { on: { RETRY: "loading" } },
  },
});`,
  },
];

const sections = [
  {
    title: "¿Qué es una Máquina de Estados Finitos (FSM)?",
    body: `Una FSM es un modelo computacional que puede estar en EXACTAMENTE UN estado a la vez.
Recibe eventos y transiciona a otro estado según reglas definidas.

     ┌─────────┐   TIMER    ┌──────────┐   TIMER    ┌──────┐
     │  Green  │ ────────→  │  Yellow  │ ────────→  │ Red  │
     └─────────┘ ←───────────────────────────────────┘

Conceptos clave:
• Estado (State): Situación actual del sistema
• Transición (Transition): Cambio de un estado a otro
• Evento (Event): Disparador de una transición
• Guardia (Guard): Condición para permitir una transición
• Acción (Action): Efecto secundario en entry/exit/transición`,
  },
  {
    title: "¿Por qué XState en lugar de useState?",
    body: `useState es excelente para UI simple. Para flujos complejos:

Problema con useState:
• Múltiples useState se desincronizan
• Imposible saber todos los estados válidos
• Efectos secundarios ocultos en useEffect
• Sin registro visual de transiciones

Solución con XState:
• Estados explícitos y finitos
• Transiciones declarativas
• Acciones separadas de la lógica
• Diagrama de estados generable
• Testing sencillo (caja negra)`,
  },
  {
    title: "Átomos, Máquinas, Actores y Servicios",
    body: `XState tiene una arquitectura en capas:

┌─────────────────────────────────────┐
│  Átomo (Atom) - Estado simple       │
│  const toggleAtom = atom(false);    │
├─────────────────────────────────────┤
│  Máquina (Machine) - Lógica finita  │
│  setup({...}).createMachine({...});  │
├─────────────────────────────────────┤
│  Actor - Instancia en ejecución     │
│  import { useMachine } from "...";  │
│  const [snapshot, send] = useMachine(machine);  │
├─────────────────────────────────────┤
│  Servicio (Service) - Invocaciones  │
│  invoke: { src: "fetchUser", ... }  │
└─────────────────────────────────────┘

• Átomo: estado simple aislado
• Máquina: define comportamiento
• Actor: máquina + estado ejecutándose
• Servicio: tarea asíncrona invocada`,
  },
  {
    title: "Guardias (Guardias / Condicionales)",
    body: `Permiten transiciones condicionales:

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
          { target: "locked" },
        ],
      },
    },
  },
});`,
  },
  {
    title: "Acciones (Entry, Exit, Transición)",
    body: `Las acciones se ejecutan en momentos específicos:

┌──────────────────────────────────────────────┐
│  Estados y sus acciones                      │
│                                              │
│  ┌──────────┐                                │
│  │  loading │  entry: mostrar spinner        │
│  │          │  exit: limpiar formulario      │
│  └──────────┘                                │
│       │                                      │
│       │ SUCCESS (acciones de transición)     │
│       ▼                                      │
│  ┌──────────┐                                │
│  │ success  │  entry: mostrar datos          │
│  └──────────┘                                │
└──────────────────────────────────────────────┘

Código:
entry: { type: "showSpinner" },
exit: { type: "cleanForm" },
on: {
  SUCCESS: {
    target: "success",
    actions: { type: "logSuccess" },
  },
},`,
  },
  {
    title: "Actores e Invocación (spawn, promise actors)",
    body: `XState puede invocar promesas, callbacks, y otros actores:

const submitOrder = async ({ context }) => {
  const res = await fetch("/api/order", {
    method: "POST",
    body: JSON.stringify(context.cart),
  });
  return res.json();
};

const machine = setup({
  actors: { submitOrderActor: submitOrder },
}).createMachine({
  initial: "idle",
  states: {
    idle: { on: { SUBMIT: "processing" } },
    processing: {
      invoke: {
        src: "submitOrderActor",
        onDone: "success",
        onError: "failed",
      },
    },
  },
});`,
  },
  {
    title: "Diagramas de Estado y Estados Jerárquicos",
    body: `XState soporta estados anidados (compuestos):

┌─────────────────────────────────────┐
│  checkout                           │
│  ┌─────────┐                        │
│  │  cart   │──NEXT──→               │
│  └─────────┘                        │
│  ┌──────────────────┐               │
│  │  shipping         │  ←──BACK──   │
│  │  ┌────────┐      │              │
│  │  │ editing │      │              │
│  │  ├────────┤      │              │
│  │  │ submitted     │              │
│  │  ├────────┤      │              │
│  │  │ validationErr │              │
│  │  └────────┘      │              │
│  └──────────────────┘              │
│  ┌─────────────────────┐           │
│  │  payment            │           │
│  │  ┌──────┐           │           │
│  │  │ idle │           │           │
│  │  ├──────────┤       │           │
│  │  │ processing │     │           │
│  │  ├──────────┤       │           │
│  │  │ failed   │       │           │
│  │  └──────┘           │           │
│  └─────────────────────┘           │
│  ┌──────────┐                      │
│  │  review  │──CONFIRM→            │
│  └──────────┘                      │
│  ┌──────────────┐                  │
│  │ confirmation │                  │
│  └──────────────┘                  │
└─────────────────────────────────────┘`,
  },
  {
    title: "Testing de Máquinas de Estado",
    body: `Las máquinas XState son funciones puras → testing sencillo:

import { createMachine } from "xstate";

test("transiciona correctamente", () => {
  const machine = createMachine(...);
  const initialState = machine.initialState;
  const nextState = machine.transition(initialState, { type: "LOGIN" });
  expect(nextState.value).toBe("loading");
});

test("guards funcionan", () => {
  const state = machine.resolveState(
    machine.initialState
  );
  const result = machine.transition(state, {
    type: "LOGIN",
    username: "admin",
    password: "wrong",
  });
  expect(result.value).toBe("error");
});

Ventajas:
• Sin mocking de React
• Sin renders
• Rápido y determinista`,
  },
];

export default function HomePage() {
  return (
    <div className="page home-page">
      <h1>Máquinas de Estado con XState</h1>
      <p className="subtitle">
          Aprende Máquinas de Estados Finitos para flujos de UI empresariales
          complejos
      </p>

      <div className="demo-links">
        <Link to="/traffic-light" className="demo-card">
          <h3>Semáforo</h3>
          <p>Máquina simple de 3 estados</p>
        </Link>
        <Link to="/auth-flow" className="demo-card">
          <h3>Auth Flow</h3>
          <p>Login con guards y contexto</p>
        </Link>
        <Link to="/checkout" className="demo-card">
          <h3>Checkout</h3>
          <p>Wizard multi-paso con estados jerárquicos</p>
        </Link>
      </div>

      {sections.map((s, i) => (
        <section key={i} className="section">
          <h2>{s.title}</h2>
          <p>{s.body}</p>
        </section>
      ))}

      <section className="section">
        <h2>Comparativa: useState vs useReducer vs XState</h2>
        <pre className="code-block">{codeExamples[0].content}</pre>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Característica</th>
              <th>useState</th>
              <th>useReducer</th>
              <th>XState</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Estados explícitos</td>
              <td>✗</td>
              <td>✗</td>
              <td>✓</td>
            </tr>
            <tr>
              <td>Transiciones declarativas</td>
              <td>✗</td>
              <td>✗</td>
              <td>✓</td>
            </tr>
            <tr>
              <td>Guardias</td>
              <td>✗ (if/else)</td>
              <td>✗ (if/else)</td>
              <td>✓</td>
            </tr>
            <tr>
              <td>Estados jerárquicos</td>
              <td>✗</td>
              <td>✗</td>
              <td>✓</td>
            </tr>
            <tr>
              <td>Visualización</td>
              <td>✗</td>
              <td>✗</td>
              <td>✓</td>
            </tr>
            <tr>
              <td>Testing sin React</td>
              <td>✗</td>
              <td>✗</td>
              <td>✓</td>
            </tr>
            <tr>
              <td>Actores/concurrencia</td>
              <td>✗</td>
              <td>✗</td>
              <td>✓</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="section">
        <h2>Proyecto: Checkout Wizard Multi-paso</h2>
        <p>
          El proyecto principal es un asistente de compra completo de 5 pasos:
        </p>
        <pre className="code-block">
          {`Carrito → Envío → Pago → Revisar → Confirmación

  • Cada paso es un estado de la máquina
  • Envío y Pago tienen sub-estados (anidados)
  • Guardias validan formularios antes de avanzar
  • El pago invoca un servicio asíncrono (actor)
  • Se puede retroceder y cancelar en cualquier momento
  • El contexto mantiene todos los datos del pedido`}
        </pre>
      </section>

      <section className="section">
        <h2>Ejercicios Prácticos</h2>
        <ol className="exercises">
          <li>
            <strong>Semáforo peatonal:</strong> Añade un estado "flashing"
            intermitente y un evento PEDESTRIAN_BUTTON.
          </li>
          <li>
            <strong>Auth con 2FA:</strong> Añade un sub-estado "twoFactor"
            entre loading y authenticated que requiera un código.
          </li>
          <li>
            <strong>Checkout con descuento:</strong> Añade un estado
            "coupon" después de cart donde se aplique un cupón de descuento
            al contexto.
          </li>
          <li>
            <strong>Dashboard con pestañas:</strong> Crea una máquina para
            un dashboard con pestañas (resumen, gráficos, tabla) con
            lazy-loading al entrar a cada pestaña.
          </li>
          <li>
            <strong>Editor multi-paso con persistencia:</strong> Añade un
            efecto que guarde el contexto en localStorage en cada transición
            y lo recupere al iniciar.
          </li>
        </ol>
      </section>
    </div>
  );
}
