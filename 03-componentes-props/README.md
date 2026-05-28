# 03 — Componentes y Props

Esta sección te enseñará el corazón de React: los componentes. Aprenderás a crear componentes reutilizables, pasar datos con props, usar la prop especial children, y componer componentes pequeños para construir interfaces complejas. También verás el patrón render prop.

Los componentes son funciones que retornan JSX. Las **props** son los argumentos que reciben.

## Componente funcional

```jsx
// Header.jsx — por convención, PascalCase
const Header = ({ titulo, subtitulo }) => {
  return (
    <header>
      <h1>{titulo}</h1>
      <p>{subtitulo}</p>
    </header>
  );
};

export default Header;
```

## Usar un componente

```jsx
import Header from './Header';

const App = () => {
  return (
    <div>
      <Header titulo="Mi App" subtitulo="Bienvenido" />
    </div>
  );
};
```

## Children

```jsx
const Card = ({ children, className }) => {
  return <div className={`card ${className}`}>{children}</div>;
};

// Uso
<Card>
  <h2>Título</h2>
  <p>Contenido</p>
</Card>
```

## Props por defecto

```jsx
const Boton = ({ texto = "Click", color = "blue" }) => {
  return <button style={{ backgroundColor: color }}>{texto}</button>;
};
```

## Composición vs Herencia

React usa **composición**: componentes pequeños se combinan para formar otros más grandes.

```jsx
const Pagina = () => (
  <Layout>
    <Sidebar />
    <Main>
      <Card>
        <h2>Contenido</h2>
      </Card>
    </Main>
  </Layout>
);
```

## Proyecto

Crea componentes `Card`, `Button`, `Avatar` y `List` que reciban props y se compongan entre sí.

## Ejercicios

1. Crea un componente `UserCard` que reciba `{ name, email, avatar }` y muestre una tarjeta
2. Crea un componente `List` que reciba `{ items, renderItem }` — usa la prop `renderItem` como función para renderizar cada elemento (patrón render prop)
3. Crea un layout `PageLayout` con `header`, `sidebar` y `main` usando `children`

## ▶️ Cómo ejecutar

```bash
cd 03-componentes-props
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
