# 29 — Internacionalización (i18n) con react-i18next

Las aplicaciones empresariales necesitan soporte multi-idioma. i18next + react-i18next es la solución estándar. Aprenderás a configurar traducciones, cambiar idioma, formatear fechas/números y manejar plurales.

## Conceptos Clave

### Instalación
```bash
npm install i18next react-i18next i18next-browser-languagedetector
```

### Configuración
```js
// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  es: { translation: { welcome: 'Bienvenido', logout: 'Cerrar sesión' } },
  en: { translation: { welcome: 'Welcome', logout: 'Log out' } },
};

i18n.use(LanguageDetector).use(initReactI18next).init({
  resources,
  fallbackLng: 'es',
  interpolation: { escapeValue: false },
});
```

### Uso en componentes
```jsx
import { useTranslation } from 'react-i18next';

const Navbar = () => {
  const { t, i18n } = useTranslation();

  return (
    <div>
      <h1>{t('welcome')}</h1>
      <button onClick={() => i18n.changeLanguage('en')}>EN</button>
      <button onClick={() => i18n.changeLanguage('es')}>ES</button>
    </div>
  );
};
```

### Traducciones con parámetros
```json
{
  "greeting": "Hola {{name}}, tienes {{count}} mensajes"
}
```
```jsx
<p>{t('greeting', { name: 'Ana', count: 5 })}</p>
```

### Plurales
```json
{
  "messages": "{{count}} mensaje",
  "messages_plural": "{{count}} mensajes"
}
```

## ▶️ Cómo ejecutar

```bash
cd 29-i18n
npm install
npm run dev
```

Abre http://localhost:5173 y prueba cambiar entre idiomas.
