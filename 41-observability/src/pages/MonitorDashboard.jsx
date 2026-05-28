import { useState, useEffect } from 'react';
import { getLogs } from '../lib/logger';
import { getVitals, subscribeVitals, getVitalRating } from '../lib/webVitals';
import { logger } from '../lib/logger';

const VITAL_LABELS = {
  CLS: 'CLS',
  LCP: 'LCP (ms)',
  FID: 'FID (ms)',
  FCP: 'FCP (ms)',
  TTFB: 'TTFB (ms)',
};

export default function MonitorDashboard() {
  const [vitals, setVitals] = useState(getVitals);
  const [logs, setLogs] = useState(() => getLogs().slice(-20));
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsub = subscribeVitals((v) => setVitals(v));
    return unsub;
  }, []);

  function refresh() {
    setVitals(getVitals());
    setLogs(getLogs().slice(-20));
    setTick((t) => t + 1);
    logger.info('Dashboard refreshed manually', null, 'MonitorDashboard');
  }

  const errorCount = logs.filter((l) => l.level === 'ERROR').length;

  return (
    <div>
      <h1>Dashboard de Monitoreo</h1>

      <div style={{ marginBottom: '1rem' }}>
        <button onClick={refresh}>Refrescar</button>
      </div>

      <div className="card-grid">
        {Object.entries(VITAL_LABELS).map(([key, label]) => {
          const value = vitals[key];
          const rating = getVitalRating(key, value);
          const display = value !== null ? (key === 'CLS' ? value.toFixed(3) : Math.round(value)) : '—';
          return (
            <div key={key} className={`card vital-card ${rating}`}>
              <div className="label">{label}</div>
              <div className="value">{display}</div>
            </div>
          );
        })}
      </div>

      <div className="card">
        <h3>Resumen</h3>
        <p>Errores en los últimos logs: <strong style={{ color: errorCount > 0 ? '#f85149' : '#3fb950' }}>{errorCount}</strong></p>
        <p>Total de logs en buffer: <strong>{logs.length}</strong></p>
      </div>

      <div className="card">
        <h3>Últimos 20 logs</h3>
        <div className="log-container">
          {logs.length === 0 && <div className="log-entry" style={{ color: '#484f58' }}>Sin logs</div>}
          {logs.map((entry, i) => (
            <div key={i} className="log-entry">
              <span className="ts">{entry.timestamp.slice(11, 19)}</span>
              <span className={`level ${entry.level}`}>[{entry.level}]</span>
              <span className="msg">{entry.message}</span>
              {entry.component && (
                <span style={{ color: '#484f58', marginLeft: '0.5rem' }}>({entry.component})</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
