import { useState, useEffect, useCallback } from 'react';

const stages = [
  { id: 'commit', name: 'Commit', icon: '📝', duration: '2s' },
  { id: 'lint', name: 'Lint', icon: '🔍', duration: '45s' },
  { id: 'test', name: 'Test', icon: '🧪', duration: '2m 10s' },
  { id: 'build', name: 'Build', icon: '📦', duration: '1m 30s' },
  { id: 'deploy-staging', name: 'Deploy Staging', icon: '🚀', duration: '3m' },
  { id: 'e2e', name: 'E2E Tests', icon: '🔄', duration: '5m 15s' },
  { id: 'deploy-prod', name: 'Deploy Prod', icon: '🌍', duration: '4m' },
];

const stageDetails = {
  commit: {
    log: [
      '[main 8a3f2b1] feat: add user authentication module',
      ' 5 files changed, 234 insertions(+)',
      ' create mode 100644 src/auth/AuthProvider.tsx',
      ' create mode 100644 src/auth/useAuth.ts',
      ' Pushed to origin/main',
    ],
    status: 'completed',
  },
  lint: {
    log: [
      'Running ESLint on src/...',
      'src/auth/AuthProvider.tsx: 0 errors, 0 warnings',
      'src/auth/useAuth.ts: 0 errors, 0 warnings',
      'TypeScript check passed',
      'Lint completed successfully',
    ],
    status: 'completed',
  },
  test: {
    log: [
      'vitest run --coverage',
      ' ✓ src/test/App.test.jsx (2 tests)',
      ' ✓ src/test/auth.test.tsx (8 tests)',
      ' ✓ src/test/api.test.ts (15 tests)',
      'Test Files: 3 passed (3 of 3)',
      'Coverage: 87.5% statements, 82.3% branches',
    ],
    status: 'completed',
  },
  build: {
    log: [
      'vite build',
      'vite v6.0.0 building for production...',
      '✓ 142 modules transformed',
      'dist/index.html                 1.45 kB',
      'dist/assets/index-Dj8e4a2T.js   142.3 kB',
      'Build completed in 1m 30s',
    ],
    status: 'active',
  },
  'deploy-staging': {
    log: [
      'Deploying to staging (us-east-1)...',
      'Pulling Docker image: v1.2.3-build.456',
      'Starting container on port 3000',
      'Health check: OK (2/2 attempts)',
      'Waiting for approval...',
    ],
    status: 'pending',
  },
  e2e: {
    log: [
      'Running Playwright E2E tests...',
      'Waiting for deploy-staging to complete...',
    ],
    status: 'pending',
  },
  'deploy-prod': {
    log: [
      'Manual approval required',
      'Awaiting deployment approval...',
    ],
    status: 'pending',
  },
};

export default function PipelinePage() {
  const [activeStage, setActiveStage] = useState('build');
  const [progress, setProgress] = useState(0);

  const simulateProgress = useCallback(() => {
    const idx = stages.findIndex((s) => s.id === activeStage);
    const base = (idx / stages.length) * 100;
    setProgress(base + Math.random() * (100 / stages.length) * 0.6);
  }, [activeStage]);

  useEffect(() => {
    const interval = setInterval(simulateProgress, 2000);
    return () => clearInterval(interval);
  }, [simulateProgress]);

  const getStatusClass = (id) => {
    const detail = stageDetails[id];
    if (detail.status === 'completed') return 'completed';
    if (detail.status === 'active') return 'active';
    if (detail.status === 'failed') return 'failed';
    return '';
  };

  const activeDetail = stageDetails[activeStage];

  return (
    <div>
      <div className="page-header">
        <h1>Pipeline Visualizer</h1>
        <p>Simulación interactiva del pipeline de CI/CD</p>
      </div>

      <div className="card">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="pipeline">
          {stages.map((stage, i) => (
            <>
              <div
                key={stage.id}
                className={`pipeline-stage ${getStatusClass(stage.id)}`}
                onClick={() => setActiveStage(stage.id)}
              >
                <div className={`stage-node ${getStatusClass(stage.id)}`}>
                  {stage.icon}
                </div>
                <span className="stage-name">{stage.name}</span>
                <span className="stage-duration">{stage.duration}</span>
              </div>
              {i < stages.length - 1 && (
                <span className="pipeline-arrow">→</span>
              )}
            </>
          ))}
        </div>
      </div>

      <div className="card stage-detail">
        <h2>Detalle: {stages.find((s) => s.id === activeStage)?.name}</h2>
        <div className="code-block">
          {activeDetail.log.map((line, i) => (
            <span key={i} className="code-line">
              {line}
            </span>
          ))}
        </div>
        <p style={{ marginTop: '1rem', color: '#64748b', fontSize: '0.8rem' }}>
          Estado: {activeDetail.status === 'completed' ? '✅ Completado' : activeDetail.status === 'active' ? '🔄 En progreso' : '⏳ Pendiente'}
        </p>
      </div>
    </div>
  );
}
