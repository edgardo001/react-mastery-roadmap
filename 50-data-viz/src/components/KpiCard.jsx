export default function KpiCard({ label, value, unit, change, changeType, sparkline }) {
  const arrow = changeType === 'positive' ? '↑' : '↓'
  const arrowClass = changeType === 'positive' ? 'kpi-up' : 'kpi-down'
  const color = changeType === 'positive' ? '#4caf50' : changeType === 'negative' ? '#f44336' : '#888'

  return (
    <div className="kpi-card">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">
        {value}<span className="kpi-unit">{unit}</span>
      </div>
      {change !== undefined && (
        <div className="kpi-change" style={{ color }}>
          <span className={arrowClass}>{arrow}</span> {Math.abs(change).toFixed(1)}%
        </div>
      )}
      {sparkline && <div className="kpi-sparkline">{sparkline}</div>}
    </div>
  )
}
