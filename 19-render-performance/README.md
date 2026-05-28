# 18 — Optimización de Renderizado

El rendimiento es crítico en apps con muchos datos y usuarios. Aprenderás a usar React.memo, useMemo y useCallback para evitar re-renders innecesarios, implementar code splitting con lazy + Suspense, virtualizar listas grandes con @tanstack/react-virtual, y usar el Profiler de React DevTools para diagnosticar cuellos de botella.

## ¿Por qué React re-renderiza?

Un componente se re-renderiza cuando:
1. Cambia su estado (`useState` setter)
2. Cambia su contexto (`useContext`)
3. Su padre se re-renderiza (por defecto, **todos los hijos se re-renderizan**)

## React.memo — evitar re-renders innecesarios

```jsx
import { memo } from 'react';

const ExpensiveList = memo(({ items }) => {
  console.log('Renderizando lista...');
  return items.map(item => <li key={item.id}>{item.name}</li>);
});

// Solo se re-renderiza si items cambia (referencia)
```

### Ojo con funciones/objetos inline

```jsx
// ❌ Mal: cada render del padre crea una nueva función
<ExpensiveList items={items} onClick={() => handleClick(id)} />

// ✅ Bien: función estable
<ExpensiveList items={items} onClick={handleClick} />
```

## useMemo — memorizar valores calculados

```jsx
import { useMemo } from 'react';

const total = useMemo(() => {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}, [items]);

// También para objetos/arrays que pasas como props
const config = useMemo(() => ({
  theme: 'dark',
  pageSize: 10,
}), []);
```

## useCallback — memorizar funciones

```jsx
import { useCallback } from 'react';

const handleDelete = useCallback((id) => {
  setItems(prev => prev.filter(item => item.id !== id));
}, []);
// La función se mantiene estable entre renders si las dependencias no cambian
```

## React.lazy + Suspense — code splitting

```jsx
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Users = lazy(() => import('./pages/Users'));

const App = () => (
  <Suspense fallback={<Spinner />}>
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/users" element={<Users />} />
    </Routes>
  </Suspense>
);
```

## Virtualización para listas grandes

```bash
npm install @tanstack/react-virtual
```

```jsx
import { useVirtualizer } from '@tanstack/react-virtual';

const VirtualList = ({ items }) => {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
  });

  return (
    <div ref={parentRef} style={{ height: '400px', overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize() }}>
        {virtualizer.getVirtualItems().map(virtualItem => (
          <div
            key={virtualItem.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: virtualItem.size,
              transform: `translateY(${virtualItem.start}px)`,
            }}
          >
            {items[virtualItem.index].name}
          </div>
        ))}
      </div>
    </div>
  );
};
```

## Profiling con React DevTools

1. Instala React Developer Tools (extensión del navegador)
2. Ve a la pestaña **Profiler**
3. Graba interacciones y analiza:
   - ¿Qué componentes se renderizaron?
   - ¿Por qué se renderizaron? (causa: state, props, context, parent)
   - ¿Cuánto tiempo tomó cada render?

## Reglas de oro para performance

1. **useMemo** para cálculos costosos
2. **useCallback** para funciones que pasas a hijos memoizados
3. **React.memo** para componentes que reciben las mismas props frecuentemente
4. **lazy + Suspense** para división de código por ruta
5. **Virtualización** para listas de +500 items
6. **Evita** objetos/arrays/funciones inline en props de hijos memoizados

## Proyecto

Optimiza la tabla maestra y el dashboard:
- Memoriza columnas y configuraciones estáticas
- Virtualiza la lista si tiene muchos registros
- Lazy load de rutas pesadas
- Implementa `React.memo` en componentes de fila de tabla
- Analiza con Profiler antes/después

## Ejercicios

1. Implementa un `useWhyDidYouUpdate` hook que loguee por qué un componente se re-renderizó
2. Mide el tiempo de render con `console.time` / `performance.now`
3. Implementa transiciones con `useTransition` para actualizaciones no urgentes
4. Configura lazy loading para imágenes (intersection observer)

## Cómo ejecutar

```bash
cd 19-render-performance
npm install
npm run dev
```

Abre http://localhost:5173. Prueba los botones para comparar rendimiento entre lista normal y virtualizada.
