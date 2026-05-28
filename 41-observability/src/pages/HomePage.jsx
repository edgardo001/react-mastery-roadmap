import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div>
      <h1>Observabilidad en React</h1>
      <div className="section">
        <h2>¿Qué es la observabilidad?</h2>
        <p>
          La observabilidad permite entender el estado interno de un sistema
          mediante la recolección y análisis de <strong>logs</strong>,{' '}
          <strong>métricas</strong> y <strong>trazas</strong> (los tres pilares).
        </p>
        <ul style={{ marginBottom: '1rem', paddingLeft: '1.5rem', color: '#8b949e' }}>
          <li><strong>Logs</strong> — Registros estructurados de eventos con timestamp y nivel de severidad.</li>
          <li><strong>Métricas</strong> — Valores numéricos agregados (Web Vitals, latencia, tasas de error).</li>
          <li><strong>Trazas</strong> — Recorrido de una solicitud a través del sistema (spans, context propagation).</li>
        </ul>
        <p>
          En aplicaciones enterprise, la observabilidad es crítica para detectar
          errores en producción, entender el rendimiento real desde la perspectiva
          del usuario y depurar problemas complejos.
        </p>
      </div>

      <div className="section">
        <h2>Herramientas incluidas</h2>
        <div className="card">
          <h3>Sentry</h3>
          <p>
            Plataforma de monitoreo de errores y rendimiento. Captura excepciones,
            trazas de rendimiento y sesiones de usuario con reproducción (Replay).
          </p>
        </div>
        <div className="card">
          <h3>Web Vitals</h3>
          <p>
            Métricas reales de usuario (RUM) que miden la experiencia: CLS (estabilidad visual),
            LCP (carga), FID/INP (interactividad), FCP (primer pintado) y TTFB (respuesta del servidor).
          </p>
        </div>
        <div className="card">
          <h3>Logger estructurado</h3>
          <p>
            Módulo de logging con niveles (DEBUG, INFO, WARN, ERROR), salida
            formateada por consola y buffer en memoria para consulta en tiempo real.
          </p>
        </div>
      </div>

      <div className="quick-links">
        <Link to="/monitor">Dashboard de monitoreo</Link>
        <Link to="/errors">Simulación de errores</Link>
        <Link to="/vitals">Web Vitals</Link>
        <Link to="/logs">Visor de logs</Link>
      </div>
    </div>
  );
}
