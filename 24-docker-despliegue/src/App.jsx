export default function App() {
  return (
    <div className="container">
      <div className="logo">🐳</div>
      <h1>Docker Deployed!</h1>
      <p className="subtitle">Aplicación React desplegada con Docker multi-stage</p>
      <div className="badges">
        <span className="badge blue">React 19</span>
        <span className="badge green">Vite 6</span>
        <span className="badge purple">Docker</span>
        <span className="badge orange">Nginx</span>
      </div>
      <div className="features">
        <div className="feature">
          <div className="icon">📦</div>
          <h3>Multi-stage Build</h3>
          <p>Build en Node 20, serve con Nginx Alpine</p>
        </div>
        <div className="feature">
          <div className="icon">⚡</div>
          <h3>Gzip + Cache</h3>
          <p>Compresión y caché de assets estáticos</p>
        </div>
        <div className="feature">
          <div className="icon">🔀</div>
          <h3>API Proxy</h3>
          <p>Proxy inverso hacia backend en /api</p>
        </div>
        <div className="feature">
          <div className="icon">🚀</div>
          <h3>CI/CD</h3>
          <p>Pipeline automatizado con GitHub Actions</p>
        </div>
      </div>
    </div>
  );
}
