# 02 — Introducción a React con Vite

Aprenderás a crear tu primer proyecto React usando Vite, entenderás qué es JSX y cómo se diferencia del HTML tradicional, y descubrirás cómo React renderiza componentes en el DOM. Al finalizar tendrás tu primer componente funcional funcionando.

React es una librería para construir interfaces de usuario basadas en componentes. **Vite** es el bundler moderno que usaremos (reemplaza a Create React App).

## Crear proyecto

```bash
npm create vite@latest . -- --template react
npm install
npm run dev
```

## Estructura inicial

```
src/
├── main.jsx        # Punto de entrada, renderiza App
├── App.jsx         # Componente raíz
├── App.css
└── index.css
```

## JSX

JSX = JavaScript + XML. Permite escribir HTML dentro de JS:

```jsx
const elemento = <h1>Hola Mundo</h1>;

const App = () => {
  return (
    <div>
      <h1>Título</h1>
      <p>Esto es JSX</p>
    </div>
  );
};
```

### Reglas del JSX
1. **Un solo elemento raíz** — usa `<> </>` (Fragment) para evitar `<div>` extra
2. **Cierra todas las etiquetas**: `<img />`, `<br />`
3. **`className` en vez de `class`**
4. **Llaves `{}` para expresiones JS**:
   ```jsx
   const nombre = "Ana";
   return <h1>Hola {nombre}</h1>;
   ```

## Renderizado

```jsx
// main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

- `StrictMode`: ejecuta efectos dos veces en desarrollo para detectar bugs (solo dev)
- `createRoot`: nuevo API de React 18+

## Proyecto

Inicia un proyecto Vite + React y modifica `App.jsx` para mostrar:
- Tu nombre
- Una lista de tecnologías que conoces
- Un contador simple (sin estado aún, solo JSX)

## Ejercicios

1. Crea un componente `Saludo` que reciba un nombre y muestre "Hola, [nombre]!"
2. Renderiza una lista de 3 elementos usando `map` dentro de JSX
3. Muestra la fecha actual usando `new Date().toLocaleDateString()` dentro de `{}`

## ▶️ Cómo ejecutar

```bash
cd 02-intro-react
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
