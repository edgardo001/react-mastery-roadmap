import { useReducer } from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { todoReducer, todoInitial } from './reducers/todoReducer';
import { cartReducer, cartInitial } from './reducers/cartReducer';
import CounterWithReducer from './components/CounterWithReducer';
import TodoList from './components/TodoList';
import ShoppingCart from './components/ShoppingCart';

function DemoCounter() {
  return <CounterWithReducer />;
}

function DemoTodo() {
  const [state, dispatch] = useReducer(todoReducer, todoInitial);
  return <TodoList state={state} dispatch={dispatch} />;
}

function DemoCart() {
  const [state, dispatch] = useReducer(cartReducer, cartInitial);
  return <ShoppingCart state={state} dispatch={dispatch} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1>⚡ useReducer</h1>
        <p className="subtitle">Tres patrones con useReducer + Context/Reducer</p>

        <nav style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <NavLink to="/" className={({ isActive }) => `btn btn-sm ${isActive ? '' : 'btn-outline'}`} end>Contador</NavLink>
          <NavLink to="/todos" className={({ isActive }) => `btn btn-sm ${isActive ? '' : 'btn-outline'}`}>Tareas</NavLink>
          <NavLink to="/cart" className={({ isActive }) => `btn btn-sm ${isActive ? '' : 'btn-outline'}`}>Carrito</NavLink>
        </nav>

        <Routes>
          <Route path="/" element={<DemoCounter />} />
          <Route path="/todos" element={<DemoTodo />} />
          <Route path="/cart" element={<DemoCart />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
