export default function LazySection() {
  return (
    <div className="lazy-section">
      <h2>Sección Cargada con Lazy Loading</h2>
      <p style={{ color: '#a8a29e', marginBottom: '1rem' }}>
        Este componente se cargó usando <code>React.lazy()</code> + <code>Suspense</code>.
      </p>
      <div className="stats-bar" style={{ justifyContent: 'center' }}>
        <div className="stat-card">
          <div className="value">⚡</div>
          <div className="label">Lazy Loaded</div>
        </div>
        <div className="stat-card">
          <div className="value">📦</div>
          <div className="label">Code Splitting</div>
        </div>
        <div className="stat-card">
          <div className="value">🚀</div>
          <div className="label">Optimizado</div>
        </div>
      </div>
    </div>
  );
}
