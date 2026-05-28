import { useState } from 'react';
import { useFlagStore } from '../stores/flagStore';

const AVAILABLE_GROUPS = ['admin', 'user', 'beta', 'premium', 'viewer'];

export default function AdminPage() {
  const { flags, updateFlag, resetFlags, exportFlags, importFlags } = useFlagStore();
  const [importJson, setImportJson] = useState('');
  const [showImport, setShowImport] = useState(false);

  return (
    <div className="page admin-page">
      <h1>Panel de Administración</h1>
      <p className="page-subtitle">Gestiona los feature flags de la aplicación</p>

      <div className="admin-toolbar">
        <button className="btn btn-danger" onClick={resetFlags}>
          Restablecer defaults
        </button>
        <button className="btn btn-secondary" onClick={() => {
          navigator.clipboard.writeText(exportFlags());
        }}>
          Copiar JSON
        </button>
        <button className="btn btn-secondary" onClick={() => setShowImport(!showImport)}>
          {showImport ? 'Cerrar import' : 'Importar JSON'}
        </button>
      </div>

      {showImport && (
        <div className="card import-section">
          <textarea
            className="import-textarea"
            rows={6}
            value={importJson}
            onChange={(e) => setImportJson(e.target.value)}
            placeholder="Pega el JSON de configuración aquí..."
          />
          <button className="btn btn-primary" onClick={() => { importFlags(importJson); setImportJson(''); }}>
            Importar
          </button>
        </div>
      )}

      <div className="flags-list">
        {Object.entries(flags).map(([key, flag]) => (
          <div key={key} className="card flag-card">
            <div className="flag-header">
              <div className="flag-info">
                <h3 className="flag-name">{flag.name}</h3>
                <code className="flag-key">{flag.key}</code>
                <p className="flag-desc">{flag.description}</p>
                <span className={`flag-type-badge type-${flag.type}`}>{flag.type}</span>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={flag.enabled}
                  onChange={(e) => updateFlag(key, { enabled: e.target.checked })}
                />
                <span className="toggle-slider" />
              </label>
            </div>

            <div className="flag-controls">
              {flag.type === 'percentage' && (
                <div className="percentage-control">
                  <label>Porcentaje: <strong>{flag.percentage}%</strong></label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={flag.percentage}
                    onChange={(e) => updateFlag(key, { percentage: Number(e.target.value) })}
                    className="slider"
                  />
                  <div className="slider-labels">
                    <span>0%</span>
                    <span>50%</span>
                    <span>100%</span>
                  </div>
                </div>
              )}

              {flag.type === 'targeting' && (
                <div className="targeting-control">
                  <label>Grupos objetivo:</label>
                  <div className="group-chips">
                    {AVAILABLE_GROUPS.map((group) => {
                      const selected = flag.targeting?.groups?.includes(group) || false;
                      return (
                        <button
                          key={group}
                          className={`chip ${selected ? 'chip-active' : ''}`}
                          onClick={() => {
                            const current = flag.targeting?.groups || [];
                            const next = selected
                              ? current.filter((g) => g !== group)
                              : [...current, group];
                            updateFlag(key, { targeting: { groups: next } });
                          }}
                        >
                          {group}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
