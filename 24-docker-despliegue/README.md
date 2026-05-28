# 23 — Docker, CI/CD y Despliegue a Producción

Llevar tu app a producción requiere contenerización, integración continua y despliegue automatizado. Aprenderás a crear Dockerfiles multi-etapa con NGINX, configurar Docker Compose con frontend + backend + base de datos, implementar CI/CD con GitHub Actions, y desplegar a un VPS con zero-downtime.

## Dockerfile multi-etapa

```dockerfile
# ==== Etapa 1: Build ====
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ==== Etapa 2: Servir con NGINX ====
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## nginx.conf

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    # Gzip
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;

    # SPA: todas las rutas al index.html
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache de archivos estáticos
    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Proxy a API (opcional)
    location /api/ {
        proxy_pass http://backend:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Docker Compose

```yaml
# docker-compose.yml
version: '3.8'
services:
  frontend:
    build: .
    ports:
      - "80:80"
    depends_on:
      - backend
    environment:
      - VITE_API_URL=/api

  backend:
    build: ./server
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/app
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - db

  db:
    image: postgres:16-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      - POSTGRES_DB=app
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass

volumes:
  postgres_data:
```

## GitHub Actions CI/CD

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build Docker image
        run: docker build -t myapp:${{ github.sha }} .
      - name: Push to registry
        run: |
          docker tag myapp:${{ github.sha }} ghcr.io/myuser/myapp:latest
          docker push ghcr.io/myuser/myapp:latest
      - name: Deploy to server
        uses: appleboy/ssh-action@v1.0.3
        with:
          host: ${{ secrets.HOST }}
          username: ${{ secrets.USER }}
          key: ${{ secrets.SSH_KEY }}
          script: |
            cd /opt/myapp
            docker compose pull
            docker compose up -d --force-recreate
```

## Variables de entorno en producción

```bash
# .env.production (no committear, usar secrets del CI)
VITE_API_URL=https://api.miapp.com
```

```js
// vite.config.js — loadEnv
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    define: {
      __APP_VERSION__: JSON.stringify(env.npm_package_version),
    },
  };
});
```

## Buenas prácticas de producción

| Práctica | Implementación |
|----------|---------------|
| Compresión | Gzip/Brotli en NGINX |
| Cache estático | `Cache-Control: public, immutable` para assets con hash |
| HTTPS | Certbot/Let's Encrypt + NGINX |
| Health check | Endpoint `/api/health` |
| Rate limiting | express-rate-limit en API |
| Logging | Morgan + Winston en backend |
| Monitoreo | Sentry para errores frontend |
| CI/CD | GitHub Actions + Docker |
| Rolling update | docker compose up -d --force-recreate |
| Backups | Volumen Docker para BD + cron |

## Despliegue a VPS

```bash
# 1. Conectarse por SSH
ssh user@tu-servidor

# 2. Instalar Docker + Docker Compose
curl -fsSL https://get.docker.com | sh

# 3. Clonar repo y configurar
git clone https://github.com/tuuser/tuapp.git
cd tuapp
cp .env.example .env
nano .env  # configurar variables

# 4. Iniciar
docker compose up -d

# 5. Configurar NGINX como proxy reverso (opcional)
# 6. Configurar SSL con Certbot
```

## Proyecto

Despliega la aplicación completa:
1. Crea Dockerfile multi-etapa para el frontend
2. Crea docker-compose.yml con frontend + backend + base de datos
3. Configura GitHub Actions para CI/CD (test + build + deploy)
4. Despliega a un VPS (DigitalOcean, AWS, Linode) o usa Railway/Render

## Ejercicios

1. Configura SSL/TLS con Let's Encrypt + Certbot
2. Implementa health checks en docker-compose
3. Agrega un CDN (Cloudflare) para assets estáticos
4. Configura logging centralizado (ELK stack o similar)
5. Implementa blue-green deployment o canary releases

## Cómo ejecutar

```bash
cd 24-docker-despliegue
npm install
npm run dev          # App React normal

# Para construir y ejecutar con Docker:
docker compose up --build
```

Abre http://localhost:80 para ver la app servida con NGINX.
