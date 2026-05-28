import { useState } from 'react';
import * as Sentry from '@sentry/react';
import { logger } from '../lib/logger';

export default function ErrorDemo() {
  const [result, setResult] = useState(null);

  function throwReactError() {
    setResult({ type: 'error', text: 'Lanzando error en handler...' });
    logger.warn('User triggered a React error', null, 'ErrorDemo');
    throw new Error('Error lanzado desde el botón "Throw React Error"');
  }

  function unhandledPromise() {
    setResult({ type: 'info', text: 'Rechazando promesa sin catch... mira la consola.' });
    logger.warn('User triggered an unhandled promise rejection', null, 'ErrorDemo');
    new Promise((_, reject) => reject(new Error('Promesa rechazada intencionalmente')));
  }

  async function simulateApiError() {
    setResult(null);
    logger.info('Simulating API error', null, 'ErrorDemo');
    try {
      const res = await fetch('https://this-domain-does-not-exist-12345.com/api');
      const data = await res.json();
      setResult({ type: 'success', text: `Respuesta inesperada: ${JSON.stringify(data)}` });
    } catch (err) {
      logger.error('API fetch failed', { message: err.message }, 'ErrorDemo');
      Sentry.captureException(err);
      setResult({ type: 'error', text: `Error de API: ${err.message}` });
    }
  }

  function sentryCapture() {
    logger.info('Manually capturing exception with Sentry', null, 'ErrorDemo');
    const err = new Error('Error capturado manualmente con Sentry.captureException()');
    Sentry.captureException(err);
    setResult({ type: 'success', text: 'Excepción enviada a Sentry (revisa el dashboard de Sentry).' });
  }

  return (
    <div>
      <h1>Simulación de Errores</h1>
      <p>Usa los botones para probar distintos mecanismos de captura de errores.</p>

      <div className="button-group">
        <button className="danger" onClick={throwReactError}>
          Throw React Error
        </button>
        <button className="warn" onClick={unhandledPromise}>
          Unhandled Promise Rejection
        </button>
        <button className="danger" onClick={simulateApiError}>
          Simulate API Error
        </button>
        <button onClick={sentryCapture}>
          Sentry Captured Error
        </button>
      </div>

      {result && (
        <div className={result.type === 'error' ? 'error-result' : 'success-result'}>
          {result.text}
        </div>
      )}

      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3>¿Qué está pasando?</h3>
        <p>
          <strong>Throw React Error</strong> — Lanza un error en el manejador de click.
          El <code>Sentry.ErrorBoundary</code> lo captura y muestra su fallback.
        </p>
        <p>
          <strong>Unhandled Promise Rejection</strong> — Una promesa se rechaza sin catch.
          El evento <code>unhandledrejection</code> global lo captura y lo envía a Sentry.
        </p>
        <p>
          <strong>Simulate API Error</strong> — Intenta fetch a una URL inválida.
          El error se captura con try/catch y se envía a Sentry manualmente.
        </p>
        <p>
          <strong>Sentry Captured Error</strong> — Envía una excepción directamente
          a Sentry con <code>captureException()</code>. No interrumpe el flujo.
        </p>
      </div>
    </div>
  );
}
