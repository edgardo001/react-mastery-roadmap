# 10 — Custom Hooks

Los custom hooks son la herramienta más poderosa de React para reutilizar lógica con estado. Aprenderás a crear tus propios hooks como useFetch, useLocalStorage, useDebounce, useToggle y useMediaQuery. Entenderás las reglas de los hooks y cómo componerlos para crear abstracciones limpias y reutilizables.

Los custom hooks son funciones que reutilizan lógica con estado. Siguen la regla de nombrarse `use*`.

## Reglas
- Son funciones JS que usan hooks de React
- Comienzan con `use`
- Pueden llamar a otros hooks
- Cada componente obtiene su propio estado (aislado)

## useFetch

```jsx
const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error(`Error ${res.status}`);
        return res.json();
      })
      .then(json => { if (!cancelled) setData(json); })
      .catch(err => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [url]);

  return { data, loading, error };
};

// Uso
const { data: users, loading } = useFetch('/api/users');
```

## useLocalStorage

```jsx
const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};
```

## useDebounce

```jsx
const useDebounce = (value, delay = 500) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};

// Uso
const busqueda = useDebounce(inputValue, 300);
// useEffect dispara fetch cuando busqueda cambia
```

## useMediaQuery (responsive)

```jsx
const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [query]);

  return matches;
};

// Uso
const isMobile = useMediaQuery('(max-width: 768px)');
```

## Proyecto

Crea una carpeta `hooks/` con estos hooks y utilízalos en una app:
- `useFetch` para obtener datos
- `useDebounce` para búsqueda con delay
- `useLocalStorage` para persistir tema y preferencias

## Ejercicios

1. `useToggle`: hook que alterna un booleano (`const [on, toggle] = useToggle(false)`)
2. `useDocumentTitle`: cambia el título de la pestaña dinámicamente
3. `useIntersectionObserver`: detecta cuando un elemento es visible (scroll infinito)
4. `useCounter`: hook de contador con `{value, increment, decrement, reset}`

## ▶️ Cómo ejecutar

```bash
cd 10-custom-hooks
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
