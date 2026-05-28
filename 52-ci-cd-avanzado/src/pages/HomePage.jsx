export default function HomePage() {
  const metrics = [
    { value: 'Diario', label: 'Frecuencia de deploy' },
    { value: '< 1h', label: 'Lead Time' },
    { value: '< 30m', label: 'MTTR' },
    { value: '< 5%', label: 'Tasa de fallo' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>CI/CD Avanzado</h1>
        <p>Integración y despliegue continuo para equipos enterprise</p>
      </div>

      <div className="grid-3">
        {metrics.map((m) => (
          <div className="card metric-card" key={m.label}>
            <div className="metric-value">{m.value}</div>
            <div className="metric-label">{m.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <h2>¿Por qué CI/CD?</h2>
          <p>
            La Integración Continua (CI) y el Despliegue Continuo (CD) son
            prácticas fundamentales en equipos modernos que buscan entregar
            software de calidad de forma rápida y confiable.
          </p>
          <ul>
            <li>Detección temprana de errores</li>
            <li>Feedback inmediato a desarrolladores</li>
            <li>Despliegues repetibles y auditables</li>
            <li>Reducción de riesgos en producción</li>
            <li>Automatización de tareas repetitivas</li>
          </ul>
        </div>

        <div className="card">
          <h2>Etapas del Pipeline</h2>
          <ul>
            <li><strong>Commit</strong> - El desarrollador sube código al repositorio</li>
            <li><strong>Lint & Typecheck</strong> - Calidad de código estática</li>
            <li><strong>Pruebas Unitarias</strong> - Tests automatizados con cobertura</li>
            <li><strong>Build</strong> - Compilación y empaquetado</li>
            <li><strong>Deploy Staging</strong> - Despliegue en preproducción</li>
            <li><strong>E2E Tests</strong> - Pruebas de punta a punta</li>
            <li><strong>Deploy Producción</strong> - Liberación a usuarios finales</li>
          </ul>
        </div>
      </div>

      <div className="card">
        <h2>Cultura DevOps</h2>
        <p>
          CI/CD no es solo herramientas — es una cultura que promueve la
          colaboración entre desarrollo y operaciones. Los equipos DevOps
          comparten la responsabilidad del ciclo de vida completo del software,
          desde la planificación hasta la operación en producción.
        </p>
        <div className="grid-3" style={{ marginTop: '1rem' }}>
          <div className="card" style={{ background: '#0f172a' }}>
            <h3>Colaboración</h3>
            <p>Equipos unificados sin silos entre dev y ops</p>
          </div>
          <div className="card" style={{ background: '#0f172a' }}>
            <h3>Automatización</h3>
            <p>Procesos repetibles sin intervención manual</p>
          </div>
          <div className="card" style={{ background: '#0f172a' }}>
            <h3>Medición</h3>
            <p>Métricas objetivas para mejorar continuamente</p>
          </div>
        </div>
      </div>
    </div>
  );
}
