# 52 - CI/CD Avanzado

Módulo de formación sobre Integración Continua y Despliegue Continuo (CI/CD) para entornos enterprise. Incluye pipelines multi-entorno, estrategias de despliegue como Blue/Green y Canary, y automatización completa con GitHub Actions.

---

## Tabla de Contenidos

- [Pipeline CI/CD](#pipeline-cicd)
- [Estrategia Multi-Entorno](#estrategia-multi-entorno)
- [GitHub Actions](#github-actions)
- [Variables de Entorno y Secretos](#variables-de-entorno-y-secretos)
- [Docker Multi-Stage](#docker-multi-stage)
- [Estrategias de Despliegue](#estrategias-de-despliegue)
- [Feature Branch Preview](#feature-branch-preview)
- [Pruebas Automatizadas](#pruebas-automatizadas)
- [Quality Gates](#quality-gates)
- [Estrategias de Rollback](#estrategias-de-rollback)
- [Despliegue en la Nube](#despliegue-en-la-nube)
- [Ejercicios Prácticos](#ejercicios-prácticos)
- [Cómo Ejecutar](#cómo-ejecutar)

---

## Pipeline CI/CD

El pipeline sigue el flujo:

```
Commit → Lint → Test → Build → Deploy Staging → E2E → Deploy Producción
```

### Etapas

| Etapa | Descripción | Tiempo estimado |
|-------|-------------|-----------------|
| **Commit** | El desarrollador sube código al repositorio | 2s |
| **Lint** | ESLint + TypeCheck - verifica calidad de código | 45s |
| **Test** | Pruebas unitarias con Vitest + cobertura | 2m 10s |
| **Build** | Vite build - empaquetado de producción | 1m 30s |
| **Deploy Staging** | Despliegue automático en pre-producción | 3m |
| **E2E** | Playwright - pruebas de punta a punta | 5m 15s |
| **Deploy Producción** | Aprobación manual + Blue/Green | 4m |

### Ejemplo de pipeline local

```bash
# 1. Lint
npm run lint

# 2. Tests con cobertura
npm run test -- --coverage

# 3. Build
npm run build

# 4. Preview local
npm run preview
```

---

## Estrategia Multi-Entorno

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ Development  │ ──→ │   Staging    │ ──→ │  Production  │
│ (local)      │     │ (pre-prod)   │     │   (live)     │
└──────────────┘     └──────────────┘     └──────────────┘
```

| Entorno | Propósito | URL | Variables |
|---------|-----------|-----|-----------|
| **Development** | Desarrollo local, pruebas unitarias | `localhost:3000` | `VITE_ENV=development`, `VITE_API_URL=http://localhost:3001` |
| **Staging** | Pre-producción, E2E tests | `staging.example.com` | `VITE_ENV=staging`, `VITE_API_URL=https://api-staging.example.com` |
| **Production** | Usuarios finales | `example.com` | `VITE_ENV=production`, `VITE_API_URL=https://api.example.com` |

---

## GitHub Actions

### Workflow completo (`.github/workflows/deploy.yml`)

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: "20"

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
          node-version: ${{ matrix.node-version }}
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
      - run: npm ci
      - run: npm run test -- --coverage

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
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
          npx vercel --token ${{ secrets.VERCEL_TOKEN }} \
            --prod --scope ${{ secrets.VERCEL_SCOPE }} \
            --env VITE_ENV=staging

  e2e:
    needs: deploy-staging
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - name: Install Playwright
        run: npx playwright install --with-deps chromium
      - name: Run E2E tests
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
        run: echo "Approval received. Deploying..."
      - name: Blue/Green Deployment
        run: |
          echo "Current: Blue (v1.2.2)"
          echo "Deploying to Green: v1.2.3"
          echo "Health check passed"
          echo "Switching traffic to Green (100%)"
```

### Conceptos clave

**Workflow**: Archivo YAML que define la automatización. Se ejecuta en respuesta a eventos.

**Job**: Unidad de trabajo que ejecuta múltiples pasos en el mismo runner.

**Step**: Comando individual dentro de un job (action o shell command).

**Matrix**: Ejecuta el mismo job con diferentes configuraciones (ej: Node 20 y 22).

**Needs**: Define dependencias entre jobs. Los jobs se ejecutan en paralelo si no tienen dependencias.

**Runner**: Máquina virtual Ubuntu que ejecuta los jobs.

---

## Variables de Entorno y Secretos

### Variables por entorno

```bash
# development (.env)
VITE_API_URL=http://localhost:3001/api
VITE_ENV=development

# staging (.env.staging)
VITE_API_URL=https://api-staging.example.com
VITE_ENV=staging

# production (.env.production)
VITE_API_URL=https://api.example.com
VITE_ENV=production
```

### Secretos en GitHub

Configurados en Settings → Secrets and variables → Actions:

| Secreto | Propósito |
|---------|-----------|
| `VERCEL_TOKEN` | Token para deploys en Vercel |
| `VERCEL_SCOPE` | Team ID de Vercel |
| `DOCKER_USERNAME` | Usuario del registry Docker |
| `DOCKER_PASSWORD` | Password del registry Docker |

---

## Docker Multi-Stage

```dockerfile
# Stage 1: Build
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Servir con nginx
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:80/ || exit 1
CMD ["nginx", "-g", "daemon off;"]
```

**¿Por qué multi-stage?**
- La imagen final solo contiene nginx y los archivos estáticos (~20MB)
- Node y las dependencias de build no están en la imagen final
- Menor superficie de ataque, menor tamaño, mejores tiempos de descarga

### Comandos útiles

```bash
# Construir
docker build -t app:latest .

# Ejecutar
docker run -p 3000:80 app:latest

# Con docker-compose
docker-compose up --build
```

---

## Estrategias de Despliegue

### Rolling Update

Actualiza instancias de a una. No requiere infraestructura duplicada.

```
Instancia 1: ✅ v2 (nueva)
Instancia 2: 🔄 v2 (actualizando)
Instancia 3: ⏳ v1
Instancia 4: ⏳ v1
```

**Ventajas**: Sin infraestructura extra, sin downtime.
**Riesgos**: Versiones mixtas durante el despliegue.
**Uso**: Clústeres con balanceador de carga y múltiples instancias.

### Blue/Green

Mantiene dos entornos idénticos. Cambia el tráfico instantáneamente.

```
Blue:  v1.2.2 (inactivo)
Green: v1.2.3 (activo)  ← 100% tráfico
```

**Ventajas**: Rollback instantáneo (cambiar router), cero downtime.
**Riesgos**: Costo duplicado, migración de DB compleja.
**Uso**: Aplicaciones críticas donde el downtime no es aceptable.

### Canary

Despliega gradualmente la nueva versión a un porcentaje creciente de usuarios.

```
Fase 1:  10% usuarios → v2,  90% → v1
Fase 2:  25% usuarios → v2,  75% → v1
Fase 3:  50% usuarios → v2,  50% → v1
Fase 4: 100% usuarios → v2
```

**Ventajas**: Detección temprana con impacto limitado.
**Riesgos**: Monitoreo en tiempo real necesario.
**Uso**: Cambios graduales con métricas y alertas.

### Feature Preview

Por cada Pull Request se genera un entorno efímero.

```
PR #42 → https://pr-42.preview.example.com (entorno aislado)
main   → https://example.com (entorno estable)
```

**Ventajas**: Revisión visual sin código local, entorno aislado.
**Riesgos**: Consumo de recursos, latencia al crear/destruir.
**Uso**: Equipos que revisan muchos PRs con cambios visuales.

---

## Feature Branch Preview

```yaml
name: Preview Deploy

on:
  pull_request:
    types: [opened, synchronize]

jobs:
  preview:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci && npm run build
      - name: Deploy preview
        run: |
          npx vercel --token ${{ secrets.VERCEL_TOKEN }} \
            --scope ${{ secrets.VERCEL_SCOPE }}
```

Cada PR obtiene una URL única donde los revisores pueden ver los cambios en vivo antes de fusionar.

---

## Pruebas Automatizadas

### Unitarias (Vitest)

```bash
npm run test
```

```javascript
// src/test/App.test.jsx
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from '../App';

test('renders CI/CD heading', () => {
  render(<BrowserRouter><App /></BrowserRouter>);
  expect(screen.getByText(/CI.CD/i)).toBeInTheDocument();
});
```

### Integración

Pruebas que verifican la interacción entre componentes y servicios.

```javascript
test('navigates to pipeline page', async () => {
  render(<BrowserRouter><App /></BrowserRouter>);
  await userEvent.click(screen.getByText('Pipeline'));
  expect(screen.getByText(/Pipeline Visualizer/i)).toBeInTheDocument();
});
```

### E2E (Playwright)

```javascript
// tests/e2e/home.spec.js
import { test, expect } from '@playwright/test';

test('homepage shows metrics', async ({ page }) => {
  await page.goto(process.env.BASE_URL);
  await expect(page.locator('.metric-card')).toHaveCount(4);
});
```

---

## Quality Gates

El pipeline bloquea el avance si no se cumplen los umbrales:

### Cobertura de código (Vitest)

```javascript
// vitest.config.js
coverage: {
  provider: 'v8',
  threshold: {
    statements: 80,
    branches: 75,
    functions: 80,
    lines: 80,
  },
}
```

### Lint y Typecheck

```bash
npm run lint    # ESLint - errores y warnings
npm run typecheck  # TypeScript
```

### Gates en el workflow

| Gate | Herramienta | Umbral | Bloquea |
|------|-------------|--------|---------|
| Lint | ESLint | 0 errores | Sí |
| Typecheck | tsc | Sin errores | Sí |
| Cobertura | Vitest + V8 | ≥ 80% statements | Sí |
| Tests | Vitest | 100% pasando | Sí |
| E2E | Playwright | 100% pasando | Sí |
| Aprobación manual | GitHub Environments | Aprobación | Sí |

---

## Estrategias de Rollback

### 1. Git Revert

```bash
# Revierte el último commit manteniendo historia
git revert HEAD
git push origin main
```

### 2. Docker Tag Revert

```bash
# Asumiendo que el tag anterior sigue disponible
docker pull myapp:previous-tag
docker tag myapp:previous-tag myapp:latest
docker push myapp:latest
kubectl rollout undo deployment/myapp
```

### 3. Blue/Green Rollback

```bash
# En Blue/Green, el rollback es cambiar el router
# al entorno anterior
kubectl apply -f service-blue.yaml  # Redirige tráfico a Blue
```

### 4. Base de Datos (Migraciones)

```bash
# Ejecutar migración reversa
npm run migrate:down  # Revertir última migración

# O restaurar backup
pg_restore -d mydb backup_before_deploy.sql
```

### Tabla comparativa

| Estrategia | Velocidad | Complejidad | Riesgo |
|------------|-----------|-------------|--------|
| Git revert | Media | Baja | Requiere nuevo CI run |
| Docker tag | Rápida | Media | Imagen anterior disponible |
| Blue/Green | Instantánea | Baja | Costo extra de infra |
| DB rollback | Lenta | Alta | Pérdida de datos posible |

---

## Despliegue en la Nube

### Vercel (más simple para frontend)

```bash
npx vercel --prod --token $VERCEL_TOKEN --scope $VERCEL_SCOPE
```

### Railway

```bash
railway up --service my-app
railway domain --production
```

### AWS S3 + CloudFront

```bash
aws s3 sync dist/ s3://my-bucket --delete
aws cloudfront create-invalidation --distribution-id XYZ --paths "/*"
```

### Docker + VPS

```bash
docker build -t myapp:latest .
docker push registry.example.com/myapp:latest
ssh server "docker pull registry.example.com/myapp:latest && docker-compose up -d"
```

### Ejemplo de deploy con Docker Compose en servidor

```yaml
# docker-compose.yml (producción)
version: '3.8'
services:
  app:
    image: ghcr.io/mi-org/mi-app:latest
    ports:
      - "3000:80"
    environment:
      - VITE_ENV=production
    healthcheck:
      test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://localhost:80/health"]
    restart: unless-stopped
```

---

## Ejercicios Prácticos

### Ejercicio 1: Pipeline básico

Crea un workflow de GitHub Actions que:
- Se ejecute en push a cualquier rama
- Ejecute lint y test
- Suba los resultados como artefactos

<details>
<summary>Solución</summary>

```yaml
name: Basic CI

on: [push]

jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm run test -- --coverage
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: coverage
          path: coverage/
```
</details>

### Ejercicio 2: Matrix build

Añade Node 18, 20 y 22 al job de lint usando matrix strategy.

<details>
<summary>Solución</summary>

```yaml
lint:
  strategy:
    matrix:
      node-version: [18, 20, 22]
  steps:
    - uses: actions/setup-node@v4
      with:
        node-version: ${{ matrix.node-version }}
```
</details>

### Ejercicio 3: Multi-entorno

Configura variables de entorno diferentes para staging y producción usando GitHub Environments.

<details>
<summary>Solución</summary>

```yaml
deploy-staging:
  environment:
    name: staging
    url: https://staging.example.com

deploy-production:
  environment:
    name: production
    url: https://example.com
```
</details>

### Ejercicio 4: Canary con Docker

Escribe un script que divida el tráfico 25%-75% entre dos versiones usando Docker y nginx.

<details>
<summary>Solución</summary>

```nginx
upstream app {
    server app-v2:80 weight=25;
    server app-v1:80 weight=75;
}
```
</details>

### Ejercicio 5: Rollback automatizado

Crea un workflow que revierta el último deploy si los tests E2E fallan en producción.

<details>
<summary>Solución</summary>

```yaml
name: Auto Rollback

on:
  workflow_run:
    workflows: ["Deploy Production"]
    types: [completed]

jobs:
  rollback:
    if: ${{ github.event.workflow_run.conclusion == 'failure' }}
    runs-on: ubuntu-latest
    steps:
      - run: |
          echo "Rolling back to previous version..."
          kubectl rollout undo deployment/myapp
```
</details>

---

## Cómo Ejecutar

### Requisitos

- Node.js 20+
- npm 9+
- Git
- Docker (opcional)

### Instalación

```bash
# Clonar y entrar al directorio
cd 52-ci-cd-avanzado

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

### Tests

```bash
# Ejecutar tests
npm run test

# Modo watch
npm run test:watch

# Con cobertura
npm run test -- --coverage
```

### Lint y TypeCheck

```bash
npm run lint
npm run typecheck
```

### Build

```bash
# Build de producción
npm run build

# Preview local del build
npm run preview
```

### Docker

```bash
# Construir imagen
docker build -t ci-cd-avanzado .

# Ejecutar
docker run -p 3000:80 ci-cd-avanzado

# Con docker-compose
docker-compose up --build
```

### Variables de entorno

```bash
# Copiar ejemplo
cp .env.example .env

# Editar según entorno
# VITE_API_URL=http://localhost:3001/api
# VITE_ENV=development
```

---

## Estructura del proyecto

```
52-ci-cd-avanzado/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Workflow CI/CD completo
├── src/
│   ├── components/
│   │   └── Navbar.jsx          # Barra de navegación con badge de entorno
│   ├── pages/
│   │   ├── HomePage.jsx        # Landing page con métricas clave
│   │   ├── PipelinePage.jsx    # Visualizador interactivo del pipeline
│   │   ├── StrategiesPage.jsx  # Comparación de estrategias de deploy
│   │   ├── ConfigPage.jsx      # Visor de configuración CI/CD
│   │   └── HealthPage.jsx      # Dashboard de salud de servicios
│   ├── test/
│   │   ├── setup.js            # Setup de testing
│   │   └── App.test.jsx        # Tests unitarios
│   ├── App.css                 # Estilos dark theme
│   ├── App.jsx                 # Router principal
│   └── main.jsx                # Entry point
├── .dockerignore
├── .env.example
├── .gitignore
├── docker-compose.yml
├── Dockerfile                  # Multi-stage build
├── index.html
├── nginx.conf                  # SPA + seguridad + caché
├── package.json
├── vite.config.js
└── vitest.config.js            # Config de testing con cobertura
```

---

## Referencias

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Docker Multi-stage Builds](https://docs.docker.com/build/building/multi-stage/)
- [Vite Deployment](https://vitejs.dev/guide/static-deploy.html)
- [Vitest Coverage](https://vitest.dev/guide/coverage.html)
- [Playwright](https://playwright.dev/)
- [Vercel CLI](https://vercel.com/docs/cli)
- [Blue/Green Deployment Pattern](https://martinfowler.com/bliki/BlueGreenDeployment.html)
- [Canary Release](https://martinfowler.com/bliki/CanaryRelease.html)
