# 26 — Tailwind CSS + React

Tailwind CSS es el framework de utilidades CSS más popular. En lugar de escribir CSS personalizado, usas clases utilitarias directamente en el JSX. Aprenderás a integrar Tailwind con Vite + React, crear componentes con diseño responsivo y modo oscuro.

## Conceptos Clave

### Instalación en Vite
```bash
npm install -D tailwindcss @tailwindcss/vite
```

```js
// vite.config.js
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

```css
/* src/index.css */
@import "tailwindcss";
```

### Clases utilitarias
```jsx
<div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Título</h1>
  <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
    Click
  </button>
</div>
```

### Responsive Design
```jsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {/* 1 col en mobile, 2 en sm, 3 en lg, 4 en xl */}
</div>
```

### Dark Mode
```jsx
// Configurar en index.css
@variant dark (&:where(.dark, .dark *));

// Uso
<div className="bg-white dark:bg-gray-900 text-black dark:text-white">
```

### Componentes reutilizables con clsx
```bash
npm install clsx
```

```jsx
import clsx from 'clsx';

const Button = ({ variant = 'primary', size = 'md', children }) => (
  <button className={clsx(
    'rounded font-semibold transition',
    {
      'bg-blue-600 text-white hover:bg-blue-700': variant === 'primary',
      'bg-gray-200 text-gray-800 hover:bg-gray-300': variant === 'secondary',
      'bg-red-600 text-white hover:bg-red-700': variant === 'danger',
    },
    {
      'px-3 py-1 text-sm': size === 'sm',
      'px-4 py-2 text-base': size === 'md',
      'px-6 py-3 text-lg': size === 'lg',
    }
  )}>
    {children}
  </button>
);
```

## ▶️ Cómo ejecutar

```bash
cd 26-tailwind-css
npm install
npm run dev
```

Abre http://localhost:5173. Modifica las clases Tailwind para ver los cambios en tiempo real.
