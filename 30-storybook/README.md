# 30 — Storybook (Catálogo de Componentes)

Storybook permite desarrollar, documentar y testear componentes de forma aislada. Es la herramienta estándar para equipos que mantienen librerías de UI. Aprenderás a crear historias, documentar props y visualizar variantes de cada componente.

## Conceptos Clave

### Instalación
```bash
npx storybook@latest init --builder vite
```

### Estructura
```
.storybook/
├── main.js      # Configuración global
└── preview.js   # Decoradores globales
src/
└── stories/
    ├── Button.stories.jsx
    └── Card.stories.jsx
```

### Escribir stories
```jsx
// src/stories/Button.stories.jsx
import Button from '../components/Button';

export default {
  title: 'UI/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'danger'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export const Primary = { args: { variant: 'primary', children: 'Click me' } };
export const Secondary = { args: { variant: 'secondary', children: 'Cancel' } };
export const Disabled = { args: { disabled: true, children: 'Disabled' } };
export const Loading = { args: { loading: true, children: 'Saving...' } };
```

### Decoradores
```jsx
// .storybook/preview.js
export const decorators = [
  (Story) => (
    <div style={{ padding: '20px' }}>
      <Story />
    </div>
  ),
];
```

## ▶️ Cómo ejecutar

```bash
cd 30-storybook
npm install
npm run storybook
```

Abre http://localhost:6006. Explora los componentes en el catálogo visual.
