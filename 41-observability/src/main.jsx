import React from 'react';
import ReactDOM from 'react-dom/client';
import * as Sentry from '@sentry/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { initWebVitals } from './lib/webVitals';
import { logger } from './lib/logger';
import './App.css';

if (import.meta.env.VITE_SENTRY_DSN) {
  try {
    Sentry.init({
      dsn: import.meta.env.VITE_SENTRY_DSN,
      integrations: [Sentry.browserTracingIntegration(), Sentry.replayIntegration()],
      tracesSampleRate: 1.0,
    });
    logger.info('Sentry initialized', { dsn: import.meta.env.VITE_SENTRY_DSN }, 'main');
  } catch (err) {
    logger.warn('Sentry init failed, continuing without error tracking', err, 'main');
  }
} else {
  logger.warn('No VITE_SENTRY_DSN set — Sentry disabled', null, 'main');
}

initWebVitals();

window.addEventListener('unhandledrejection', (event) => {
  logger.error('Unhandled Promise Rejection', { reason: event.reason }, 'main');
  if (import.meta.env.VITE_SENTRY_DSN) {
    Sentry.captureException(event.reason);
  }
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Sentry.ErrorBoundary fallback={<h2>Ocurrió un error inesperado.</h2>}>
        <App />
      </Sentry.ErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>
);
