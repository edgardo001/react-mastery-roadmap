import { useState } from 'react';

const strategies = {
  bluegreen: {
    title: 'Blue/Green Deployment',
    description:
      'Mantiene dos entornos idénticos (Blue y Green). En cualquier momento, solo uno recibe tráfico. La nueva versión se despliega en el entorno inactivo y luego se cambia el tráfico.',
    benefits: [
      'Rollback instantáneo (solo cambiar el router)',
      'Cero downtime durante el despliegue',
      'Pruebas en producción antes de migrar todo el tráfico',
    ],
    risks: [
      'Costo duplicado de infraestructura',
      'La migración de base de datos puede ser compleja',
      'El cambio DNS puede tardar en propagarse',
    ],
    when: 'Ideal para aplicaciones críticas donde el downtime no es aceptable',
    diagram: (
      <div className="strategy-diagram">
        <div className="strategy-box blue active">
          Blue
          <br />v1.2.3
        </div>
        <span style={{ color: '#64748b', fontSize: '1.5rem' }}>← 100% →</span>
        <div className="strategy-box green inactive">
          Green
          <br />v1.2.2
        </div>
      </div>
    ),
  },
  canary: {
    title: 'Canary Deployment',
    description:
      'Despliega la nueva versión gradualmente, comenzando con un pequeño porcentaje de usuarios y aumentándolo progresivamente mientras se monitorean los errores.',
    benefits: [
      'Detección temprana de problemas con impacto limitado',
      'Pruebas A/B en producción con tráfico real',
      'Rollback fácil (redirigir tráfico a versión anterior)',
    ],
    risks: [
      'Monitoreo en tiempo real necesario',
      'Estado inconsistente entre versiones',
      'Requiere balanceadores con soporte de routing por peso',
    ],
    when: 'Ideal para cambios graduales con monitoreo continuo y alertas',
    diagram: (
      <div>
        <div className="strategy-diagram">
          <div className="strategy-box canary">10%</div>
          <div className="strategy-box blue inactive">90%</div>
        </div>
        <div className="traffic-bar">
          <div className="traffic-segment" style={{ width: '10%', background: '#f59e0b' }} />
          <div className="traffic-segment" style={{ width: '90%', background: '#3b82f6' }} />
        </div>
        <div className="traffic-label">Fase 1: 10% de usuarios a la nueva versión</div>
      </div>
    ),
  },
  rolling: {
    title: 'Rolling Deployment',
    description:
      'Actualiza las instancias una por una (o en lotes) reemplazando gradualmente la versión anterior por la nueva sin downtime.',
    benefits: [
      'No requiere infraestructura duplicada',
      'Sin downtime si hay múltiples instancias',
      'Despliegue progresivo y controlado',
    ],
    risks: [
      'Rollback más lento (requiere re-desplegar cada instancia)',
      'Versiones mixtas durante el despliegue pueden causar inconsistencias',
      'Requiere balanceador de carga y múltiples instancias',
    ],
    when: 'Ideal para clústeres con múltiples instancias y balanceador de carga',
    diagram: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div className="strategy-diagram" style={{ gap: '0.75rem', flexWrap: 'wrap' }}>
          <div className="strategy-box rolling">Inst 1<br />✅ v2</div>
          <div className="strategy-box rolling" style={{ opacity: 0.6 }}>Inst 2<br />🔄 v2</div>
          <div className="strategy-box blue" style={{ opacity: 0.4 }}>Inst 3<br />⏳ v1</div>
          <div className="strategy-box blue" style={{ opacity: 0.4 }}>Inst 4<br />⏳ v1</div>
        </div>
        <div className="traffic-label">Actualizando instancia 2 de 4...</div>
      </div>
    ),
  },
  preview: {
    title: 'Feature Preview / Preview Deployments',
    description:
      'Por cada Pull Request se genera un entorno efímero y aislado con los cambios de la rama. Los revisores pueden ver los cambios en vivo antes de fusionar.',
    benefits: [
      'Revisión visual sin necesidad de ejecutar el código localmente',
      'Entorno aislado por rama, sin interferencias',
      'Pruebas automatizadas contra el preview antes del merge',
    ],
    risks: [
      'Consumo de recursos si hay muchos PRs abiertos',
      'Latencia al crear/destruir entornos',
      'Complejidad de orquestación (DNS dinámico, TLS)',
    ],
    when: 'Ideal para equipos que revisan muchos PRs con cambios visuales',
    diagram: (
      <div className="strategy-diagram">
        <div className="strategy-box canary" style={{ width: 100 }}>
          PR #42
          <br />preview
        </div>
        <span style={{ color: '#64748b', fontSize: '1.5rem' }}>→</span>
        <div className="strategy-box green" style={{ width: 100 }}>
          main
          <br />stable
        </div>
      </div>
    ),
  },
};

export default function StrategiesPage() {
  const [active, setActive] = useState('bluegreen');
  const s = strategies[active];

  return (
    <div>
      <div className="page-header">
        <h1>Estrategias de Despliegue</h1>
        <p>Comparación de estrategias de deployment en producción</p>
      </div>

      <div className="strategy-toggle">
        {Object.keys(strategies).map((key) => (
          <button
            key={key}
            className={active === key ? 'active' : ''}
            onClick={() => setActive(key)}
          >
            {strategies[key].title.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="card">
        <h2>{s.title}</h2>
        <p>{s.description}</p>
        {s.diagram}

        <div className="grid-3" style={{ marginTop: '1.5rem' }}>
          <div className="card" style={{ background: '#0f172a' }}>
            <h3>Beneficios</h3>
            <ul>
              {s.benefits.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
          <div className="card" style={{ background: '#0f172a' }}>
            <h3>Riesgos</h3>
            <ul>
              {s.risks.map((r, i) => <li key={i}>{r}</li>)}
            </ul>
          </div>
          <div className="card" style={{ background: '#0f172a' }}>
            <h3>Cuándo usarlo</h3>
            <p>{s.when}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h2>Resumen comparativo</h2>
        <div className="code-block">
          <span className="code-line"><span className="code-comment"># Estrategia        | Downtime | Rollback    | Costo   | Complejidad</span></span>
          <span className="code-line"><span className="code-comment"># ------------------|----------|-------------|---------|------------</span></span>
          <span className="code-line">  Blue/Green         | Cero     | Instantáneo | Alto    | Media</span>
          <span className="code-line">  Canary             | Cero     | Rápido      | Medio   | Alta</span>
          <span className="code-line">  Rolling            | Cero     | Lento       | Bajo    | Baja</span>
          <span className="code-line">  Feature Preview    | -        | -           | Variable| Alta</span>
        </div>
      </div>
    </div>
  );
}
