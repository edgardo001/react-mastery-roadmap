# 17 — Pruebas Unitarias con Vitest + React Testing Library

Las pruebas unitarias son obligatorias en proyectos empresariales. Aprenderás a configurar Vitest con React Testing Library, escribir pruebas para componentes con eventos del usuario, probar hooks personalizados, mockear APIs con MSW, y medir cobertura de código. Verás el TDD práctico aplicado a componentes reales.

## Instalación

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

## Configuración

```js
// vitest.config.js (o dentro de vite.config.js)
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    css: true,
  },
});
```

```js
// src/test/setup.js
import '@testing-library/jest-dom';
```

```json
// package.json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest run --coverage"
  }
}
```

## Pruebas de componentes

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import Button from './Button';

describe('Button', () => {
  it('renderiza el texto correcto', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('llama onClick al hacer click', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    await userEvent.click(screen.getByText('Click'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('no llama onClick si está deshabilitado', async () => {
    const onClick = vi.fn();
    render(<Button disabled onClick={onClick}>Click</Button>);
    await userEvent.click(screen.getByText('Click'));
    expect(onClick).not.toHaveBeenCalled();
  });
});
```

## Pruebas de hooks

```jsx
import { renderHook, act } from '@testing-library/react';
import useCounter from './useCounter';

describe('useCounter', () => {
  it('inicia con valor por defecto', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.value).toBe(0);
  });

  it('incrementa correctamente', () => {
    const { result } = renderHook(() => useCounter(10));
    act(() => result.current.increment());
    expect(result.current.value).toBe(11);
  });

  it('respeta el valor máximo', () => {
    const { result } = renderHook(() => useCounter(5, { max: 5 }));
    act(() => result.current.increment());
    expect(result.current.value).toBe(5);
  });
});
```

## Mocks de API

```jsx
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';

const handlers = [
  http.get('/api/users', () => {
    return HttpResponse.json([
      { id: 1, name: 'Ana' },
      { id: 2, name: 'Luis' },
    ]);
  }),
];

const server = setupServer(...handlers);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

## Pruebas de formularios

```jsx
import userEvent from '@testing-library/user-event';

it('envía el formulario con datos válidos', async () => {
  const onSubmit = vi.fn();
  render(<LoginForm onSubmit={onSubmit} />);

  await userEvent.type(screen.getByLabelText('Email'), 'ana@mail.com');
  await userEvent.type(screen.getByLabelText('Password'), '123456');
  await userEvent.click(screen.getByRole('button', { name: 'Ingresar' }));

  expect(onSubmit).toHaveBeenCalledWith({
    email: 'ana@mail.com',
    password: '123456',
  });
});
```

## Pruebas de contexto

```jsx
const wrapper = ({ children }) => (
  <AuthProvider initialUser={mockUser}>{children}</AuthProvider>
);

it('muestra el usuario logueado', () => {
  render(<Dashboard />, { wrapper });
  expect(screen.getByText('Bienvenido Ana')).toBeInTheDocument();
});
```

## Proyecto

Agrega pruebas unitarias al login y a la tabla maestra:
- Componente Button (render, click, disabled, variantes)
- LoginForm (validación, envío, errores)
- ProtectedRoute (redirige si no hay sesión)
- useAuth hook
- DataTable (renderiza filas, paginación, ordenamiento)

## Ejercicios

1. Prueba un componente que usa TanStack Query (mockea el queryClient)
2. Prueba el interceptor de axios (mockea el módulo)
3. Implementa pruebas de snapshot para componentes estáticos
4. Mide la cobertura y alcanza >80% en componentes críticos
5. Prueba el flujo completo: login → navegación → dashboard

## Cómo ejecutar

```bash
cd 18-pruebas-unitarias
npm install
npm test          # Ejecuta pruebas en modo watch
npm run test:ui   # UI interactiva de Vitest
npm run test:coverage  # Reporte de cobertura
```

Para ver los componentes en navegador: npm run dev
