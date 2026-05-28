# 46 - Design System

Sistema de Diseño enterprise construido con **Radix UI**, **Shadcn UI**, **CVA** y **React 19**.

---

## ¿Qué es un Design System y por qué las empresas lo necesitan?

Un **Design System** (Sistema de Diseño) es un conjunto de estándares, componentes y principios reutilizables que sirven como base para construir productos digitales. Incluye guías de estilo, patrones de interacción, componentes de UI y documentación.

### Beneficios para empresas enterprise:

| Beneficio | Descripción |
|-----------|-------------|
| **Consistencia** | Todos los productos se ven y se comportan igual |
| **Escalabilidad** | Los equipos crecen sin perder coherencia visual |
| **Eficiencia** | Los desarrolladores no reinventan componentes básicos |
| **Mantenibilidad** | Cambiar un token actualiza toda la aplicación |
| **Accesibilidad** | El cumplimiento WCAG se aplica por defecto |
| **Colaboración** | Designers y developers comparten el mismo lenguaje |

```
┌─────────────────────────────────────────────┐
│               Design System                  │
│  ┌─────────┐ ┌──────────┐ ┌──────────────┐  │
│  │ Tokens  │ │Componentes│ │ Documentación│  │
│  │ colores │ │ Button    │ │ Storybook    │  │
│  │ espacio │ │ Input     │ │ Guías        │  │
│  │ tipog.  │ │ Modal     │ │ Ejemplos     │  │
│  └─────────┘ └──────────┘ └──────────────┘  │
└─────────────────────────────────────────────┘
```

---

## Design Tokens

Los **Design Tokens** son las variables atómicas del diseño: colores, espaciado, tipografía y sombras.

### Colores

```js
// src/tokens/colors.js
export const colors = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    500: '#3b82f6',
    900: '#1e3a8a',
  },
  danger: {
    500: '#ef4444',
  },
  success: { 500: '#22c55e' },
  warning: { 500: '#f59e0b' },
};
```

### Espaciado

Basado en una escala de `0.25rem` (4px):

```js
// src/tokens/spacing.js
export const spacing = {
  1: '0.25rem',   // 4px
  2: '0.5rem',    // 8px
  4: '1rem',      // 16px
  8: '2rem',      // 32px
  16: '4rem',     // 64px
};
```

### Tipografía

```js
// src/tokens/typography.js
export const fontSize = {
  xs: '0.75rem',
  sm: '0.875rem',
  base: '1rem',
  lg: '1.125rem',
  xl: '1.25rem',
  '2xl': '1.5rem',
  '3xl': '1.875rem',
  '4xl': '2.25rem',
  '5xl': '3rem',
  '6xl': '3.75rem',
};
```

---

## Radix UI Primitives

**Radix UI** es una biblioteca de componentes **headless** y **accesibles** que proporciona el comportamiento sin incluir estilos.

### Principios de Radix:

- **Headless**: Sin estilos por defecto, tú controlas el diseño
- **Accesibles**: ARIA, navegación por teclado, focus trap
- **Componibles**: API de composición con `asChild`
- **Sin dependencias**: Ligeros, cada primitiva es su propio paquete

```jsx
import * as Dialog from '@radix-ui/react-dialog';

function Modal() {
  return (
    <Dialog.Root>
      <Dialog.Trigger>Abrir</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay />
        <Dialog.Content>
          <Dialog.Title>Título</Dialog.Title>
          <Dialog.Description>Descripción</Dialog.Description>
          <Dialog.Close>Cerrar</Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

Radix maneja automáticamente:
- Focus trap dentro del modal
- Cierre con tecla Escape
- Prevención de scroll en body
- ARIA attributes (`role="dialog"`, `aria-modal`, `aria-labelledby`)
- Navegación por teclado entre elementos focusables

---

## Shadcn UI Philosophy

**Shadcn UI** no es una biblioteca de componentes instalada vía npm. Es una **colección de componentes que copias y pegas** en tu proyecto.

### Filosofía:

1. **Copy-paste**: Tomas el código fuente del componente y lo pones en tu proyecto
2. **Personalizable**: Como es tu código, lo modificas sin restricciones
3. **Eres dueño**: No hay capa de abstracción entre tú y el componente
4. **Basado en Radix**: Cada componente usa primitivas Radix subyacentes
5. **Estilizado con Tailwind**: Usa clases utilitarias para el diseño

```jsx
// Tu Button.jsx — 100% tuyo, 100% editable
const Button = forwardRef(({ variant, size, ...props }, ref) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      ref={ref}
      {...props}
    />
  );
});
```

---

## Component API Design

### Consistencia

Todos los componentes siguen el mismo patrón de props:

```jsx
// Patrón consistente
<Button variant="primary" size="md" disabled>
<Input variant="default" size="md" error label="Email">
<Modal size="md">
```

### Variants con CVA

Usamos `class-variance-authority` para manejar variantes:

```jsx
const buttonVariants = cva(
  'base-classes',
  {
    variants: {
      variant: { primary: '...', secondary: '...' },
      size: { sm: '...', md: '...', lg: '...' },
    },
  }
);
```

### Composición

Los componentes complejos se construyen por composición:

```jsx
<Modal>
  <ModalTrigger>Abrir</ModalTrigger>
  <ModalContent>
    <ModalTitle>Título</ModalTitle>
    <ModalDescription>Desc</ModalDescription>
  </ModalContent>
</Modal>
```

---

## Accesibilidad First

Cada componente está construido con accesibilidad desde el inicio:

| Principio | Implementación |
|-----------|---------------|
| **Keyboard** | Tab, Enter, Escape, Arrow keys |
| **Screen Readers** | ARIA labels, roles, live regions |
| **Focus Management** | Focus trap en modales, focus ring visible |
| **Color Contrast** | WCAG AA mínimo |
| **Reduced Motion** | `prefers-reduced-motion` |

```jsx
// ARIA automático con Radix
<Dialog.Title id="modal-title">Título</Dialog.Title>
<Dialog.Description id="modal-desc">Desc</Dialog.Description>
// aria-labelledby y aria-describedby se asignan automáticamente
```

---

## Theming

### Modo Claro / Oscuro

El Navbar incluye un toggle de modo oscuro. Usa clases condicionales:

```css
.dark body {
  --bg: #0f172a;
  --text: #f8fafc;
}
```

### Temas Personalizados

Los tokens permiten crear temas fácilmente:

```js
const darkTokens = {
  ...semanticColors,
  background: '#0f172a',
  foreground: '#f8fafc',
};
```

---

## Documentación con Storybook

Para proyectos enterprise, **Storybook** es la herramienta estándar:

- Catálogo interactivo de componentes
- Controls para modificar props en tiempo real
- Documentación de variantes y estados
- Pruebas visuales con Chromatic
- A11y addon para auditoría de accesibilidad

---

## Versionado y Distribución

### Opciones para distribuir un Design System:

| Método | Descripción |
|--------|-------------|
| **npm package** | Publicar como `@empresa/ui` en npm privado |
| **Bit** | Componentes individuales versionados |
| **Monorepo** | Turborepo/Nx con paquetes independientes |
| **Git submodule** | Compartir como submódulo |
| **Copy-paste** | Shadcn-style, cada equipo copia los source files |

### Versionado semántico (SemVer):

```
1.0.0 → Cambios breaking
1.1.0 → Nuevas features
1.1.1 → Bug fixes
```

---

## Proyecto: Componentes del Sistema

Este proyecto incluye los siguientes componentes construidos con Radix primitives:

| Componente | Primitiva Radix | Props |
|-----------|-----------------|-------|
| **Button** | - | variant, size, disabled, loading |
| **Input** | - | variant, size, error, label |
| **Modal** | `@radix-ui/react-dialog` | size, open/onOpenChange |
| **Select** | `@radix-ui/react-select` | placeholder, disabled |
| **Toast** | `@radix-ui/react-toast` | type, duration, message |
| **Tooltip** | `@radix-ui/react-tooltip` | side, delayDuration |

---

## Ejercicios Prácticos

### Ejercicio 1: Crear un nuevo token

Agrega un nuevo color `info` con escala 50-900 al archivo `src/tokens/colors.js`.

### Ejercicio 2: Extender Button

Agrega una nueva variante `link` al componente Button que se vea como un hipervínculo.

### Ejercicio 3: Formulario con validación

Construye un formulario de login usando Button, Input y Toast. Muestra un toast de error si las credenciales son inválidas.

### Ejercicio 4: Modal con confirmación

Crea un `ConfirmModal` que extienda Modal y tenga `onConfirm` y `onCancel` callbacks.

### Ejercicio 5: Tema oscuro

Implementa un tema oscuro completo modificando los tokens semánticos y agregando CSS variables.

---

## Cómo ejecutar

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

---

## Estructura del proyecto

```
src/
├── tokens/
│   ├── colors.js
│   ├── spacing.js
│   └── typography.js
├── lib/
│   └── utils.js
├── components/
│   ├── Navbar.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── Input.jsx
│       ├── Modal.jsx
│       ├── Select.jsx
│       ├── Toast.jsx
│       ├── ToastProvider.jsx
│       └── Tooltip.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── ShowcasePage.jsx
│   ├── TokensPage.jsx
│   └── PlaygroundPage.jsx
├── App.jsx
├── App.css
└── main.jsx
```
