import { useState, useEffect } from 'react';
import { getVitals, subscribeVitals, getVitalRating } from '../lib/webVitals';
import { logger } from '../lib/logger';

const VITAL_INFO = {
  CLS: {
    label: 'Cumulative Layout Shift',
    desc: 'Mide la estabilidad visual. Cuantifica cuánto se mueven los elementos inesperadamente.',
    unit: 'score',
    green: '≤ 0.1',
    yellow: '≤ 0.25',
    red: '> 0.25',
  },
  LCP: {
    label: 'Largest Contentful Paint',
    desc: 'Mide el tiempo de carga del elemento más grande visible en la ventana.',
    unit: 'ms',
    green: '≤ 2500',
    yellow: '≤ 4000',
    red: '> 4000',
  },
  FID: {
    label: 'First Input Delay',
    desc: 'Mide la capacidad de respuesta al medir el retraso desde la primera interacción del usuario.',
    unit: 'ms',
    green: '≤ 100',
    yellow: '≤ 300',
    red: '> 300',
  },
  FCP: {
    label: 'First Contentful Paint',
    desc: 'Mide el tiempo desde que el usuario navega hasta que cualquier contenido se renderiza.',
    unit: 'ms',
    green: '≤ 1800',
    yellow: '≤ 3000',
    red: '> 3000',
  },
  TTFB: {
    label: 'Time to First Byte',
    desc: 'Mide el tiempo que tarda el servidor en responder con el primer byte.',
    unit: 'ms',
    green: '≤ 800',
    yellow: '≤ 1800',
    red: '> 1800',
  },
};

export default function VitalsPage() {
  const [vitals, setVitals] = useState(getVitals);

  useEffect(() => {
    const unsub = subscribeVitals((v) => setVitals(v));
    return unsub;
  }, []);

  function remeasure() {
    logger.info('Manual vitals re-measure triggered', null, 'VitalsPage');
  }

  return (
    <div>
      <h1>Web Vitals</h1>
      <p>
        Las métricas Web Vitals son parte de la iniciativa de Google para medir
        la experiencia real del usuario (RUM). Se recopilan de forma pasiva
        mientras el usuario interactúa con la aplicación.
      </p>

      <div style={{ marginBottom: '1rem' }}>
        <button onClick={remeasure}>Re-medir (forzar reporte)</button>
      </div>

      <div className="card-grid">
        {Object.entries(VITAL_INFO).map(([key, info]) => {
          const value = vitals[key];
          const rating = getVitalRating(key, value);
          const display =
            value !== null
              ? info.unit === 'ms'
                ? `${Math.round(value)} ms`
                : value.toFixed(3)
              : 'Esperando datos...';

          return (
            <div key={key} className={`card vital-card ${rating}`}>
              <div className="label" style={{ fontSize: '0.75rem' }}>{info.label}</div>
              <div className="value" style={{ fontSize: '1.5rem' }}>{display}</div>
              <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>{info.desc}</p>
              <div style={{ fontSize: '0.75rem', color: '#484f58', marginTop: '0.5rem' }}>
                Bueno: {info.green} | Regular: {info.yellow} | Malo: {info.red}
              </div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <h3>¿Cómo mejorar?</h3>
        <ul style={{ paddingLeft: '1.25rem', color: '#8b949e' }}>
          <li><strong>CLS:</strong> Asigna dimensiones fijas a imágenes y elementos dinámicos.</li>
          <li><strong>LCP:</strong> Optimiza imágenes, reduce bloqueo de renderizado, usa CDN.</li>
          <li><strong>FID/INP:</strong> Evita tareas largas en el hilo principal, divide el JS.</li>
          <li><strong>FCP:</strong> Elimina CSS y JS que bloqueen el renderizado inicial.</li>
          <li><strong>TTFB:</strong> Optimiza el servidor, usa caching, edge computing.</li>
        </ul>
      </div>
    </div>
  );
}
