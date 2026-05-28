# 11 — useReducer

Cuando el estado de un componente se vuelve complejo, useState se queda corto. useReducer te permite manejar lógica de estado con acciones y transiciones claras, similar a Redux pero sin librerías externas. Aprenderás a crear reducers, dispatch acciones, y combinarlo con Context API para estado global sin dependencias.

`useReducer` es una alternativa a `useState` para lógica de estado más compleja. Ideal cuando el estado tiene múltiples sub-valores o depende de acciones.

## Sintaxis

```jsx
const [state, dispatch] = useReducer(reducer, initialState);
```

## Ejemplo: Contador con useReducer

```jsx
const initialState = { count: 0 };

const reducer = (state, action) => {
  switch (action.type) {
    case 'increment': return { count: state.count + 1 };
    case 'decrement': return { count: state.count - 1 };
    case 'reset':     return { count: 0 };
    case 'set':       return { count: action.payload };
    default:          return state;
  }
};

const Counter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      <button onClick={() => dispatch({ type: 'set', payload: 100 })}>Set 100</button>
    </>
  );
};
```

## useReducer + Context (patrón estado global simple)

```jsx
const AuthContext = createContext();
const AuthDispatchContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':  return { ...state, user: action.payload };
    case 'LOGOUT': return { ...state, user: null };
    case 'SET_LOADING': return { ...state, loading: action.payload };
    default: return state;
  }
};

const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, { user: null, loading: false });

  return (
    <AuthContext.Provider value={state}>
      <AuthDispatchContext.Provider value={dispatch}>
        {children}
      </AuthDispatchContext.Provider>
    </AuthContext.Provider>
  );
};
```

## Cuándo usar useReducer vs useState

| useReducer | useState |
|---|---|
| Estado complejo (múltiples campos) | Estado simple (boolean, string, number) |
| Lógica de transición entre estados | Valor independiente |
| Múltiples acciones sobre mismo estado | Pocas actualizaciones |
| Fácil de testear (reducer puro) | Fácil de aprender |

## Proyecto

Crea un gestor del carrito de compras con `useReducer`:
- `ADD_ITEM`: añade producto con cantidad
- `REMOVE_ITEM`: elimina producto
- `UPDATE_QTY`: cambia cantidad
- `CLEAR`: vacía carrito
- Calcular total automáticamente

## Ejercicios

1. To-do list con useReducer: ADD, TOGGLE, DELETE, EDIT, CLEAR_COMPLETED
2. Juego de preguntas: NEXT_QUESTION, ANSWER, RESET, SHOW_RESULTS
3. Formulario multi-paso con reducer: NEXT_STEP, PREV_STEP, UPDATE_FIELD, VALIDATE
4. Implementa undo/redo con historial de estados (array de estados anteriores + índice)

## ▶️ Cómo ejecutar

```bash
cd 11-use-reducer
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
