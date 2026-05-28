import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  es: {
    translation: {
      welcome: 'Bienvenido a la aplicación',
      login: 'Iniciar sesión',
      logout: 'Cerrar sesión',
      email: 'Correo electrónico',
      password: 'Contraseña',
      submit: 'Enviar',
      greeting: 'Hola {{name}}',
      messages: '{{count}} mensaje',
      messages_plural: '{{count}} mensajes',
      footer: '© 2026 Todos los derechos reservados',
    },
  },
  en: {
    translation: {
      welcome: 'Welcome to the app',
      login: 'Log in',
      logout: 'Log out',
      email: 'Email',
      password: 'Password',
      submit: 'Submit',
      greeting: 'Hello {{name}}',
      messages: '{{count}} message',
      messages_plural: '{{count}} messages',
      footer: '© 2026 All rights reserved',
    },
  },
};

i18n.use(LanguageDetector).use(initReactI18next).init({
  resources,
  fallbackLng: 'es',
  interpolation: { escapeValue: false },
});

export default i18n;
