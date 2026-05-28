import { useState } from 'react'

export default function ChartCard({ title, description, children, onExport }) {
  const [fullscreen, setFullscreen] = useState(false)

  return (
    <div className={`chart-card ${fullscreen ? 'fullscreen' : ''}`}>
      <div className="chart-card-header">
        <div>
          <h3 className="chart-card-title">{title}</h3>
          {description && <p className="chart-card-desc">{description}</p>}
        </div>
        <div className="chart-card-actions">
          <button
            className="action-btn"
            title="Exportar PNG"
            onClick={onExport}
          >
            ⬇
          </button>
          <button
            className="action-btn"
            title={fullscreen ? 'Salir pantalla completa' : 'Pantalla completa'}
            onClick={() => setFullscreen(f => !f)}
          >
            {fullscreen ? '⛶' : '⛶'}
          </button>
        </div>
      </div>
      <div className="chart-card-body">
        {children}
      </div>
    </div>
  )
}
