import { useState } from 'react';
import { getLogs, clearLogs } from '../lib/logger';
import { logger } from '../lib/logger';

const LEVELS = ['ALL', 'DEBUG', 'INFO', 'WARN', 'ERROR'];

export default function LogsPage() {
  const [filter, setFilter] = useState('ALL');
  const [, setTick] = useState(0);

  function refresh() {
    setTick((t) => t + 1);
  }

  function handleClear() {
    clearLogs();
    logger.info('Logs cleared', null, 'LogsPage');
    refresh();
  }

  const allLogs = getLogs();
  const filtered = filter === 'ALL' ? allLogs : allLogs.filter((l) => l.level === filter);

  return (
    <div>
      <h1>Visor de Logs</h1>
      <p>Explora los logs estructurados generados por la aplicación.</p>

      <div className="filter-bar">
        {LEVELS.map((lvl) => (
          <button
            key={lvl}
            className={filter === lvl ? 'active-filter' : 'secondary'}
            onClick={() => setFilter(lvl)}
          >
            {lvl}
          </button>
        ))}
        <button className="secondary" onClick={refresh} style={{ marginLeft: 'auto' }}>
          Refrescar
        </button>
        <button className="danger" onClick={handleClear}>
          Limpiar logs
        </button>
      </div>

      <div className="card">
        <div style={{ marginBottom: '0.5rem', color: '#8b949e', fontSize: '0.85rem' }}>
          Mostrando {filtered.length} de {allLogs.length} logs
        </div>
        <div className="log-container" style={{ maxHeight: '600px' }}>
          {filtered.length === 0 && (
            <div className="log-entry" style={{ color: '#484f58' }}>No hay logs que mostrar.</div>
          )}
          {filtered.map((entry, i) => (
            <div key={i} className="log-entry">
              <span className="ts">{entry.timestamp}</span>
              <span className={`level ${entry.level}`}>[{entry.level}]</span>
              <span className="msg">{entry.message}</span>
              {entry.component && (
                <span style={{ color: '#484f58', marginLeft: '0.5rem' }}>
                  ({entry.component})
                </span>
              )}
              {entry.data && (
                <div style={{ color: '#8b949e', fontSize: '0.75rem', paddingLeft: '1rem' }}>
                  {JSON.stringify(entry.data)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
