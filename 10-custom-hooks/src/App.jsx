import { useState } from 'react';
import useFetch from './hooks/useFetch';
import useLocalStorage from './hooks/useLocalStorage';
import useDebounce from './hooks/useDebounce';
import useToggle from './hooks/useToggle';
import useDocumentTitle from './hooks/useDocumentTitle';
import useMediaQuery from './hooks/useMediaQuery';
import useCounter from './hooks/useCounter';

function DemoFetch() {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
  return (
    <div className="hook-card">
      <h2>useFetch</h2>
      <p className="hook-desc">Fetch genérico con estados loading/error/data</p>
      {loading && <p className="text-muted">Cargando...</p>}
      {error && <p className="text-accent">{error}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}

function DemoLocalStorage() {
  const [name, setName] = useLocalStorage('demo_name', '');
  return (
    <div className="hook-card">
      <h2>useLocalStorage</h2>
      <p className="hook-desc">Persiste datos en localStorage con JSON</p>
      <div className="row">
        <input placeholder="Escribe algo..." value={name} onChange={e => setName(e.target.value)} />
        <span className="badge badge-info">Valor: {name || '(vacío)'}</span>
      </div>
    </div>
  );
}

function DemoDebounce() {
  const [search, setSearch] = useState('');
  const debounced = useDebounce(search, 500);
  return (
    <div className="hook-card">
      <h2>useDebounce</h2>
      <p className="hook-desc">Debounce con delay configurable (500ms)</p>
      <div className="row">
        <input placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="row" style={{ marginTop: '0.5rem' }}>
        <span className="badge">Inmediato: "{search}"</span>
        <span className="badge badge-success">Debounced: "{debounced}"</span>
      </div>
    </div>
  );
}

function DemoToggle() {
  const { value, toggle, setTrue, setFalse } = useToggle(false);
  return (
    <div className="hook-card">
      <h2>useToggle</h2>
      <p className="hook-desc">Toggle booleano con helpers</p>
      <div className="row">
        <span className={`badge ${value ? 'badge-success' : ''}`}>{value ? 'ACTIVO' : 'INACTIVO'}</span>
        <button className="btn btn-sm" onClick={toggle}>Toggle</button>
        <button className="btn btn-sm btn-success" onClick={setTrue}>Activar</button>
        <button className="btn btn-sm btn-warning" onClick={setFalse}>Desactivar</button>
      </div>
    </div>
  );
}

function DemoDocumentTitle() {
  const [title, setTitle] = useState('');
  useDocumentTitle(title || '10 - Custom Hooks');
  return (
    <div className="hook-card">
      <h2>useDocumentTitle</h2>
      <p className="hook-desc">Cambia el título de la pestaña dinámicamente</p>
      <div className="row">
        <input placeholder="Nuevo título..." value={title} onChange={e => setTitle(e.target.value)} />
        <span className="badge badge-info">Título actual: {document.title}</span>
      </div>
    </div>
  );
}

function DemoMediaQuery() {
  const isMobile = useMediaQuery('(max-width: 600px)');
  const isTablet = useMediaQuery('(min-width: 601px) and (max-width: 1024px)');
  const isDesktop = useMediaQuery('(min-width: 1025px)');
  return (
    <div className="hook-card">
      <h2>useMediaQuery</h2>
      <p className="hook-desc">Detección de breakpoints responsive</p>
      <div className="row">
        <span className={`badge ${isMobile ? 'badge-success' : ''}`}>📱 Mobile {isMobile ? '✓' : ''}</span>
        <span className={`badge ${isTablet ? 'badge-success' : ''}`}>📟 Tablet {isTablet ? '✓' : ''}</span>
        <span className={`badge ${isDesktop ? 'badge-success' : ''}`}>🖥 Desktop {isDesktop ? '✓' : ''}</span>
      </div>
    </div>
  );
}

function DemoCounter() {
  const { value, increment, decrement, reset } = useCounter(0);
  return (
    <div className="hook-card">
      <h2>useCounter</h2>
      <p className="hook-desc">Contador con increment/decrement/reset</p>
      <div className="row">
        <button className="btn btn-sm btn-warning" onClick={() => decrement()}>-1</button>
        <button className="btn btn-sm" onClick={() => decrement(5)}>-5</button>
        <span className="badge" style={{ fontSize: '1.2rem', padding: '0.3rem 1rem' }}>{value}</span>
        <button className="btn btn-sm" onClick={() => increment(5)}>+5</button>
        <button className="btn btn-sm btn-success" onClick={() => increment()}>+1</button>
        <button className="btn btn-sm btn-outline" onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <h1>🔧 Custom Hooks</h1>
      <p>Demostración de 7 hooks personalizados en React 19</p>
      <div className="hooks-grid">
        <DemoFetch />
        <DemoLocalStorage />
        <DemoDebounce />
        <DemoToggle />
        <DemoDocumentTitle />
        <DemoMediaQuery />
        <DemoCounter />
      </div>
    </div>
  );
}
