import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="page home-page">
      <header className="hero">
        <h1>Feature Flags</h1>
        <p className="hero-subtitle">
          Gestión de funcionalidades con despliegues graduales, experimentos A/B y
          control de acceso basado en targeting
        </p>
      </header>

      <section className="card">
        <h2>¿Qué son los Feature Flags?</h2>
        <p>
          Los <strong>feature flags</strong> (también llamados feature toggles) son
          mecanismos que permiten activar o desactivar funcionalidades de una
          aplicación sin necesidad de hacer un deploy. Son interruptores en código
          que evalúan condiciones en tiempo de ejecución.
        </p>
      </section>

      <section className="card">
        <h2>¿Por qué son importantes?</h2>
        <div className="features-grid">
          <div className="feature-item">
            <span className="feature-icon">🔪</span>
            <h3>Kill Switches</h3>
            <p>Desactiva una funcionalidad problemática al instante sin rollback ni deploy.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📈</span>
            <h3>Gradual Rollout</h3>
            <p>Lanza funcionalidades al 1%, 10%, 50% y monitorea antes del 100%.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🧪</span>
            <h3>A/B Testing</h3>
            <p>Prueba variantes con diferentes grupos de usuarios y compara métricas.</p>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🌿</span>
            <h3>Trunk-Based Development</h3>
            <p>Mergea código sin terminar a main sin afectar a usuarios. Las flags ocultan lo incompleto.</p>
          </div>
        </div>
      </section>

      <section className="card">
        <h2>Tipos de Feature Flags</h2>
        <table className="flags-table">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Propósito</th>
              <th>Ciclo de vida</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Release Toggle</strong></td>
              <td>Controlar lanzamientos de nuevas funcionalidades</td>
              <td>Temporal (días-semanas)</td>
            </tr>
            <tr>
              <td><strong>Experiment Toggle</strong></td>
              <td>A/B testing y experimentos controlados</td>
              <td>Temporal (semanas-meses)</td>
            </tr>
            <tr>
              <td><strong>Ops Toggle</strong></td>
              <td>Kill switches para operaciones</td>
              <td>Permanente (para emergencias)</td>
            </tr>
            <tr>
              <td><strong>Permission Toggle</strong></td>
              <td>Funcionalidades por nivel de acceso (premium, admin)</td>
              <td>Permanente</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2>Estrategias de evaluación</h2>
        <div className="code-block">
          <pre>{`// Booleano simple — activado/desactivado globalmente
if (flags.newDashboard) {
  render(<NewDashboard />);
}

// Porcentaje — rollout gradual
const hash = hashUserId(user.id); // 0-99
if (hash < flags.betaSearch.percentage) {
  render(<BetaSearch />);
}

// Targeting por grupos
if (user.groups.includes('admin')) {
  render(<PremiumFeature />);
}

// Targeting por usuario específico
const allowed = ['user_42', 'user_99'];
if (allowed.includes(user.id)) {
  render(<EarlyAccess />);
}`}</pre>
        </div>
      </section>

      <section className="card">
        <h2>Servicios de Feature Flags</h2>
        <div className="features-grid">
          <div className="feature-item">
            <h3>Unleash</h3>
            <p>Open source. Auto-hosted o SaaS. Estrategias por entorno, activación programática, webhooks.</p>
          </div>
          <div className="feature-item">
            <h3>LaunchDarkly</h3>
            <p>Enterprise SaaS. SDKs multi-plataforma, targeting avanzado, experimentación, auditoría.</p>
          </div>
          <div className="feature-item">
            <h3>Split</h3>
            <p>Foco en experimentación. Métricas integradas, análisis de impacto, paneles de resultados.</p>
          </div>
          <div className="feature-item">
            <h3>Local (storage)</h3>
            <p>Para desarrollo, testing o apps simples. Sin latencia de red, sin dependencias externas.</p>
          </div>
        </div>
      </section>

      <section className="card">
        <h2>Mejores prácticas</h2>
        <ul className="best-practices">
          <li><strong>Convención de nombres:</strong> usa un formato consistente como <code>feature.area.description</code> (ej: <code>release.dashboard.new</code>)</li>
          <li><strong>Flag cleanup:</strong> una vez que una funcionalidad está estable al 100%, elimina la flag y el código muerto</li>
          <li><strong>Evitar flag hell:</strong> demasiadas flags simultáneas hacen el código imposible de testear. Mantén &lt; 10 activas</li>
          <li><strong>Auditoría:</strong> registra quién cambió qué flag y cuándo</li>
          <li><strong>Defaults seguros:</strong> las flags deben apagar la funcionalidad por defecto (opt-in)</li>
          <li><strong>Testing:</strong> prueba tu app con todas las combinaciones de flags relevantes</li>
        </ul>
      </section>

      <section className="card">
        <h2>Proyecto: Admin Panel de Feature Flags</h2>
        <p>
          Este proyecto implementa un panel de administración de feature flags con
          persistencia en localStorage y un sistema de evaluación en tiempo real.
        </p>
        <ul>
          <li><strong>Flags booleanas:</strong> interruptores on/off</li>
          <li><strong>Flags porcentuales:</strong> slider 0-100% para rollout gradual</li>
          <li><strong>Flags por targeting:</strong> selección de grupos de usuarios</li>
          <li><strong>FlagGuard:</strong> componente declarativo &lt;FlagGuard&gt;</li>
          <li><strong>useFlag hook:</strong> evaluación contextual con userId y grupos</li>
          <li><strong>Export/Import JSON:</strong> comparte configuraciones entre entornos</li>
        </ul>
        <div className="cta-buttons">
          <Link to="/admin" className="btn btn-primary">Ir al Admin</Link>
          <Link to="/demo" className="btn btn-secondary">Ver Demo</Link>
        </div>
      </section>

      <section className="card">
        <h2>Ejercicios prácticos</h2>
        <ol className="exercises">
          <li><strong>Kill Switch:</strong> Agrega una flag booleana <code>maintenanceMode</code> que muestre una página de mantenimiento en lugar del contenido normal.</li>
          <li><strong>Rollout gradual:</strong> Crea una flag <code>newCheckout</code> porcentual. Verifica que distintos userIds reciben comportamientos diferentes.</li>
          <li><strong>Flag compuesta:</strong> Implementa una flag que solo se active si el usuario es admin <em>y</em> el porcentaje es &lt; 30%.</li>
          <li><strong>Persistencia remota:</strong> Reemplaza localStorage por fetch a una API REST (mock).</li>
          <li><strong>Analytics:</strong> Agrega un contador que registre cuántas veces se evaluó cada flag y desde qué página.</li>
        </ol>
      </section>
    </div>
  );
}
