# 33 — Accesibilidad Web (a11y) + React

La accesibilidad es obligatoria en aplicaciones empresariales (WCAG 2.2, ADA). Aprenderás a crear componentes accesibles con HTML semántico, ARIA, manejo de foco, navegación por teclado y soporte para screen readers.

## Conceptos Clave

### HTML Semántico
```jsx
// ❌ Mal
<div onClick={handleClick}>Click</div>

// ✅ Bien
<button onClick={handleClick}>Click</button>

// ❌ Mal
<div>Artículo</div>

// ✅ Bien
<article>
  <h2>Título</h2>
  <p>Contenido</p>
</article>
```

### ARIA Attributes
```jsx
// Roles
<div role="tabpanel" aria-labelledby="tab-1">
  {/* contenido */}
</div>

// Estados
<button aria-expanded={isOpen} aria-controls="menu-1">
  Menu
</button>
<ul id="menu-1" role="menu" aria-hidden={!isOpen}>
  <li role="menuitem">Opción 1</li>
</ul>

// Alertas
<div role="alert" aria-live="polite">
  {errorMessage}
</div>
```

### Manejo de foco
```jsx
import { useRef, useEffect } from 'react';

const Modal = ({ isOpen, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        // Trap focus dentro del modal
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <h2 id="modal-title">Confirmar</h2>
      <button ref={closeRef} onClick={onClose}>Cerrar</button>
    </div>
  );
};
```

### Skip Navigation
```jsx
// Primer elemento enfocable al cargar la página
<a href="#main-content" className="skip-link">
  Saltar al contenido principal
</a>
<main id="main-content">
  {/* contenido */}
</main>
```

### Colores y contraste
- Relación de contraste mínima: 4.5:1 (texto normal), 3:1 (texto grande)
- No uses solo color para transmitir información
- Proporciona alternativas textuales

## ▶️ Cómo ejecutar

```bash
cd 33-accesibilidad
npm install
npm run dev
```

Prueba navegar solo con el teclado (Tab, Enter, Escape) y verifica con axe DevTools.
