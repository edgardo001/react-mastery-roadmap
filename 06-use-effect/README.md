# 06 — useEffect, Ciclo de Vida y Side Effects

Los efectos secundarios (fetch de datos, timers, event listeners) son una parte fundamental de cualquier app real. Aprenderás a usar useEffect correctamente: cuándo se ejecuta, cómo controlarlo con dependencias, cómo hacer cleanup para evitar memory leaks, y el patrón correcto para fetch de datos. También veremos useRef.

`useEffect` ejecuta código después de que el componente se renderiza. Se usa para **efectos secundarios**: fetch de datos, suscripciones, timers, manipulación del DOM.

## Sintaxis básica

```jsx
useEffect(() => {
  // código del efecto
  return () => {
    // cleanup (opcional)
  };
}, [dependencias]);
```

## Casos de uso

### 1. Sin dependencias — se ejecuta en cada render
```jsx
useEffect(() => {
  console.log("Se ejecuta en cada render");
});
```

### 2. Array vacío `[]` — solo al montar
```jsx
useEffect(() => {
  fetch('/api/data').then(res => res.json()).then(setData);
}, []); // ⚠️ si usas setData dentro, debe estar estable
```

### 3. Con dependencias — cuando cambia algo
```jsx
const [userId, setUserId] = useState(1);

useEffect(() => {
  fetch(`/api/users/${userId}`).then(res => res.json()).then(setUser);
}, [userId]);
```

### 4. Cleanup — evitar memory leaks
```jsx
useEffect(() => {
  const timer = setInterval(() => setTime(new Date()), 1000);
  return () => clearInterval(timer); // se ejecuta al desmontar
}, []);
```

## Fetch dentro de useEffect (patrón correcto)

```jsx
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  let cancelled = false;

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/data');
      if (!res.ok) throw new Error('Error de red');
      const json = await res.json();
      if (!cancelled) setData(json);
    } catch (err) {
      if (!cancelled) setError(err.message);
    } finally {
      if (!cancelled) setLoading(false);
    }
  };

  loadData();
  return () => { cancelled = true; };
}, []);
```

## useRef — para valores que no provocan re-render

```jsx
const ref = useRef(0);
ref.current += 1; // no provoca re-render

// También para referencias al DOM
const inputRef = useRef(null);
<input ref={inputRef} />;
inputRef.current.focus();
```

## Reglas de los Hooks

1. ✅ Llama hooks solo en el **nivel superior** del componente
2. ✅ Llama hooks solo en **componentes funcionales** o **custom hooks**
3. ❌ No llames hooks dentro de condicionales, loops o funciones anidadas

## Proyecto

Crea una app que:
- Obtenga posts desde `https://jsonplaceholder.typicode.com/posts`
- Muestre loading mientras carga
- Muestre error si falla
- Tenga un selector de "userId" para filtrar
- Use cleanup para cancelar peticiones si cambia el filtro

## Ejercicios

1. Cronómetro: segundos que aumentan cada 1s con botón start/stop/pause (usa setInterval + cleanup)
2. Detecta el tamaño de la ventana: muestra `window.innerWidth` en tiempo real (event listener + cleanup)
3. Auto-guardado: cada 3 segundos guarda el contenido de un textarea en localStorage
4. Debounce: input que busca después de 500ms sin escribir (usa setTimeout + cleanup)

## ▶️ Cómo ejecutar

```bash
cd 06-use-effect
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
