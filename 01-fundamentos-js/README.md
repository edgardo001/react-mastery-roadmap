# 01 — Fundamentos de JavaScript para React

En esta sección aprenderás los fundamentos de JavaScript moderno (ES6+) que necesitas dominar antes de escribir cualquier componente React. Cubriremos todo lo que aparece en los exámenes técnicos: arrow functions, destructuring, spread, módulos, promesas, async/await y los métodos de array que usarás a diario.

Antes de tocar React, debes dominar el JavaScript moderno (ES6+). Todo en React se construye sobre estas bases.

## Conceptos Clave

### 1. `let` / `const` vs `var`
- `const`: no se reasigna, usar por defecto
- `let`: se reasigna, usar cuando necesario
- `var`: evitar (scope de función, hoisting problemático)

### 2. Arrow Functions
```js
// Función tradicional
function sumar(a, b) { return a + b; }

// Arrow function (implícito)
const sumar = (a, b) => a + b;

// Arrow con un parámetro (sin paréntesis)
const cuadrado = x => x * x;
```

### 3. Template Strings
```js
const nombre = "Ana";
const saludo = `Hola ${nombre}, tienes ${edad} años`;
```

### 4. Destructuring
```js
// Arrays
const [primero, segundo] = [10, 20, 30];

// Objetos
const { nombre, edad } = persona;
const { nombre: nombreCompleto } = persona; // alias
```

### 5. Spread / Rest
```js
// Spread: expandir
const arr2 = [...arr1, 4, 5];
const obj2 = { ...obj1, nuevaProp: true };

// Rest: agrupar
function sumar(...numeros) { return numeros.reduce((a, b) => a + b); }
```

### 6. Módulos ES
```js
// export.js
export const sumar = (a, b) => a + b;
export default function restar(a, b) { return a - b; }

// import.js
import restar, { sumar } from './export.js';
```

### 7. Promesas
```js
const promesa = fetch('/api/data');
promesa.then(res => res.json()).then(data => console.log(data));
```

### 8. Async / Await
```js
const obtenerDatos = async () => {
  const res = await fetch('/api/data');
  const data = await res.json();
  return data;
};
```

### 9. Array Methods (los que más usarás en React)
```js
arr.map(x => x * 2)      // transformar cada elemento
arr.filter(x => x > 10)  // filtrar elementos
arr.find(x => x.id === 1) // encontrar uno
arr.some(x => x > 10)    // alguno cumple?
arr.every(x => x > 0)    // todos cumplen?
arr.reduce((acc, x) => acc + x, 0) // acumular
```

## Proyecto

Crea un archivo `index.html` y practica cada concepto en la consola del navegador o usa Node.js.

## Ejercicios

1. Dado un array de números, devuelve un nuevo array con cada número al cuadrado (usar `map`)
2. Dado un array de objetos `{nombre, edad}`, filtra los mayores de 18 (usar `filter`)
3. Crea una función asíncrona que obtenga datos de `https://jsonplaceholder.typicode.com/users` y los muestre
4. Usa destructuring para intercambiar valores de dos variables sin usar tercera variable

## ▶️ Cómo ejecutar

```bash
cd 01-fundamentos-js
npm install
npm run dev
```

Abre http://localhost:5173 y abre la consola del navegador (F12) para ver la salida de JavaScript. Haz clic en los botones de la página para probar cada concepto.
