# 04 — Estado y Eventos

Aquí aprenderás el concepto más importante de React: el estado. Usaremos useState para dar memoria a nuestros componentes, manejaremos eventos del usuario (click, change, submit) y entenderemos la diferencia entre estado y props. También verás el patrón lifting state up para compartir estado entre componentes.

El **estado** es la memoria del componente. Con `useState` declaramos datos que pueden cambiar y provocar un re-render.

## useState

```jsx
import { useState } from 'react';

const Contador = () => {
  const [contador, setContador] = useState(0);

  return (
    <div>
      <p>Valor: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>+1</button>
      <button onClick={() => setContador(prev => prev - 1)}>-1</button>
    </div>
  );
};
```

> **Nunca mutar el estado directamente.** Siempre usar el setter.

## Eventos sintéticos

```jsx
const Formulario = () => {
  const handleSubmit = (e) => {
    e.preventDefault(); // evitar recarga
    console.log("Enviado");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input onChange={(e) => console.log(e.target.value)} />
      <button type="submit">Enviar</button>
    </form>
  );
};
```

## Estado vs Props

| Props | State |
|-------|-------|
| Inmutables desde el padre | Mutable dentro del componente |
| Llegan de afuera | Nace dentro |
| Solo lectura | Se actualiza con setter |

## Lifting State Up

Cuando dos componentes hermanos necesitan compartir estado, **elevamos** el estado al padre común:

```jsx
const Padre = () => {
  const [valor, setValor] = useState("");

  return (
    <>
      <Input valor={valor} onChange={setValor} />
      <Display valor={valor} />
    </>
  );
};
```

## Actualización con callback

Cuando el nuevo estado depende del anterior, usa la forma funcional:

```jsx
setContador(prev => prev + 1); // seguro, incluso en actualizaciones por lotes
```

## Proyecto

Crea un formulario de registro con inputs controlados (nombre, email, password) y muestra los valores en tiempo real.

## Ejercicios

1. Contador con botones +1, -1, reset, +10
2. Input controlado que muestra en tiempo real lo que el usuario escribe
3. Componente `TemperatureConverter`: input en Celsius, muestra Fahrenheit
4. Lista de tareas (solo estado: añadir y mostrar), usando `e.preventDefault()` en submit

## ▶️ Cómo ejecutar

```bash
cd 04-estados-eventos
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
