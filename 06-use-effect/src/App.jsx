import { useState, useEffect } from 'react';
import useFetch from './hooks/useFetch';
import useTimer from './hooks/useTimer';
import useWindowSize from './hooks/useWindowSize';
import useDebounce from './hooks/useDebounce';

const PostsViewer = () => {
  const [userId, setUserId] = useState('');
  const url = userId
    ? `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    : 'https://jsonplaceholder.typicode.com/posts';
  const { data: posts, loading, error } = useFetch(url);

  return (
    <div className="component-card">
      <h3>📡 Posts desde API</h3>
      <div className="filter-row">
        <label>Filtrar por userId:</label>
        <select value={userId} onChange={(e) => setUserId(e.target.value)}>
          <option value="">Todos</option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(id => (
            <option key={id} value={id}>Usuario {id}</option>
          ))}
        </select>
      </div>

      {loading && <div className="loading">Cargando posts...</div>}
      {error && <div className="error">Error: {error}</div>}

      {posts && (
        <div className="posts-list">
          {posts.slice(0, 5).map(post => (
            <div key={post.id} className="post-item">
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Timer = () => {
  const { seconds, isRunning, start, pause, reset } = useTimer();

  const formatTime = (s) => {
    const min = String(Math.floor(s / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${min}:${sec}`;
  };

  return (
    <div className="component-card">
      <h3>⏱️ Cronómetro</h3>
      <div className="timer-display">{formatTime(seconds)}</div>
      <div className="button-row">
        {!isRunning ? (
          <button onClick={start}>▶ Iniciar</button>
        ) : (
          <button onClick={pause}>⏸ Pausar</button>
        )}
        <button onClick={reset}>⏹ Reset</button>
      </div>
    </div>
  );
};

const WindowSize = () => {
  const { width, height } = useWindowSize();

  return (
    <div className="component-card">
      <h3>📐 Tamaño de Ventana</h3>
      <div className="size-display">
        <div className="size-row">
          <span className="size-label">Ancho:</span>
          <span className="size-value">{width}px</span>
        </div>
        <div className="size-row">
          <span className="size-label">Alto:</span>
          <span className="size-value">{height}px</span>
        </div>
      </div>
    </div>
  );
};

const AutoSave = () => {
  const [content, setContent] = useState(() => {
    return localStorage.getItem('autosave-content') || '';
  });

  useEffect(() => {
    const timer = setInterval(() => {
      localStorage.setItem('autosave-content', content);
      console.log('✅ Auto-guardado:', content);
    }, 3000);

    return () => clearInterval(timer);
  }, [content]);

  return (
    <div className="component-card">
      <h3>💾 Auto-guardado (cada 3s en localStorage)</h3>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Escribe algo y se guardará automáticamente..."
        rows={4}
        className="text-area"
      />
      <p className="autosave-hint">El contenido se guarda en localStorage cada 3 segundos</p>
    </div>
  );
};

const DebouncedSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      return;
    }

    const doSearch = async () => {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts?q=${debouncedQuery}`
      );
      const data = await res.json();
      setResults(data.slice(0, 5));
    };

    doSearch();
  }, [debouncedQuery]);

  return (
    <div className="component-card">
      <h3>🔍 Búsqueda con Debounce (500ms)</h3>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Buscar posts..."
        className="text-input"
      />
      <p className="debounce-hint">
        Query actual: <strong>"{query}"</strong> | Debounced: <strong>"{debouncedQuery}"</strong>
      </p>
      {results.length > 0 && (
        <div className="search-results">
          {results.map(post => (
            <div key={post.id} className="search-result-item">{post.title}</div>
          ))}
        </div>
      )}
    </div>
  );
};

const App = () => {
  return (
    <div className="app">
      <h1 className="title">useEffect y Custom Hooks</h1>
      <p className="subtitle">Fetch, timers, eventos, localStorage, debounce — con cleanup</p>

      <div className="grid-2">
        <PostsViewer />
        <Timer />
      </div>

      <div className="grid-2">
        <WindowSize />
        <AutoSave />
      </div>

      <DebouncedSearch />
    </div>
  );
};

export default App;
