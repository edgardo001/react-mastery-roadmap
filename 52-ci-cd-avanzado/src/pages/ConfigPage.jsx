import { useState } from 'react';

const sections = [
  { id: 'overview', label: 'Visión General' },
  { id: 'triggers', label: 'Triggers' },
  { id: 'envs', label: 'Variables de Entorno' },
  { id: 'jobs', label: 'Jobs' },
];

export default function ConfigPage() {
  const [activeSection, setActiveSection] = useState('overview');

  const workflowYaml = `name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: "20"
  REGISTRY: ghcr.io
  IMAGE_NAME: \${{ github.repository }}

jobs:
  lint:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node-version }}
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck

  test:
    needs: lint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: 'npm'
      - run: npm ci
      - run: npm run test -- --coverage
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: coverage-report
          path: coverage/

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-artifact@v4
        with:
          name: build
          path: dist/

  deploy-staging:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: staging
      url: https://staging.example.com
    steps:
      - uses: actions/download-artifact@v4
        with:
          name: build
          path: dist/
      - name: Deploy to Vercel (Staging)
        run: |
          npx vercel --token \${{ secrets.VERCEL_TOKEN }} \\
            --prod --scope \${{ secrets.VERCEL_SCOPE }} \\
            --env VITE_ENV=staging

  e2e:
    needs: deploy-staging
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: 'npm'
      - run: npm ci
      - name: Run Playwright E2E
        run: npx playwright test
        env:
          BASE_URL: https://staging.example.com

  deploy-production:
    needs: e2e
    runs-on: ubuntu-latest
    environment:
      name: production
      url: https://example.com
    steps:
      - name: Manual Approval Gate
        run: echo "Approval required. Deploying to production..."
      - name: Deploy Blue/Green
        run: |
          echo "Switching traffic to new version..."
          echo "Blue: v1.2.2, Green: v1.2.3"
          echo "Traffic switched to Green (100%)"`;

  const envRef = `VITE_API_URL          API base URL
VITE_ENV              Entorno actual (development|staging|production)
VERCEL_TOKEN          Token de autenticación de Vercel
VERCEL_SCOPE          Team scope de Vercel
DOCKER_USERNAME       Usuario de Docker registry
DOCKER_PASSWORD       Password de Docker registry`;

  return (
    <div>
      <div className="page-header">
        <h1>Configuración CI/CD</h1>
        <p>Workflow de GitHub Actions completo con multi-entorno</p>
      </div>

      <div className="strategy-toggle">
        {sections.map((s) => (
          <button
            key={s.id}
            className={activeSection === s.id ? 'active' : ''}
            onClick={() => setActiveSection(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="card">
        <h2>.github/workflows/deploy.yml</h2>
        <div className="code-block">
          {workflowYaml.split('\n').map((line, i) => (
            <span key={i} className="code-line">
              {line}
            </span>
          ))}
        </div>
      </div>

      {activeSection === 'envs' && (
        <div className="card">
          <h2>Variables de Entorno y Secretos</h2>
          <div className="code-block">
            <span className="code-line"><span className="code-comment"># Variable               | Propósito</span></span>
            <span className="code-line"><span className="code-comment"># -----------------------|-----------------------------</span></span>
            {envRef.split('\n').map((line, i) => (
              <span key={i} className="code-line">{line}</span>
            ))}
          </div>
          <div className="grid-2" style={{ marginTop: '1.5rem' }}>
            <div className="card" style={{ background: '#0f172a' }}>
              <h3>Por entorno (variables)</h3>
              <ul>
                <li><strong>development:</strong> VITE_API_URL=http://localhost:3001</li>
                <li><strong>staging:</strong> VITE_API_URL=https://api-staging.example.com</li>
                <li><strong>production:</strong> VITE_API_URL=https://api.example.com</li>
              </ul>
            </div>
            <div className="card" style={{ background: '#0f172a' }}>
              <h3>Secretos (GitHub Secrets)</h3>
              <ul>
                <li>VERCEL_TOKEN - Token de deploy</li>
                <li>VERCEL_SCOPE - Team scope</li>
                <li>DOCKER_USERNAME - Registry user</li>
                <li>DOCKER_PASSWORD - Registry pass</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {activeSection === 'triggers' && (
        <div className="card">
          <h2>Triggers del Pipeline</h2>
          <div className="grid-3">
            <div className="card" style={{ background: '#0f172a' }}>
              <h3>Push a main</h3>
              <p>Pipeline completo: lint → test → build → staging → e2e → producción (con aprobación manual)</p>
            </div>
            <div className="card" style={{ background: '#0f172a' }}>
              <h3>PR a main</h3>
              <p>Ejecuta lint, test y build + genera preview deployment para revisión visual</p>
            </div>
            <div className="card" style={{ background: '#0f172a' }}>
              <h3>Programado</h3>
              <p>Cron (opcional): ejecuta E2E tests cada 6h para detectar regresiones</p>
            </div>
          </div>
        </div>
      )}

      {activeSection === 'jobs' && (
        <div className="card">
          <h2>Jobs del Workflow</h2>
          <div className="code-block">
            <span className="code-line"><span className="code-comment"># Job                | Depende de     | Propósito</span></span>
            <span className="code-line"><span className="code-comment"># -------------------|----------------|------------------------------</span></span>
            <span className="code-line">  lint               | -              | ESLint + TypeCheck (matrix)</span>
            <span className="code-line">  test               | lint           | Vitest + cobertura ≥ 80%</span>
            <span className="code-line">  build              | test           | Vite build + subir artefactos</span>
            <span className="code-line">  deploy-staging     | build          | Deploy a entorno staging</span>
            <span className="code-line">  e2e                | deploy-staging | Playwright vs staging</span>
            <span className="code-line">  deploy-production  | e2e            | Aprobación manual + Blue/Green</span>
          </div>
        </div>
      )}
    </div>
  );
}
