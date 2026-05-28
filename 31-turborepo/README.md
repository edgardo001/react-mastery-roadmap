Este proyecto demuestra la estructura de un monorepo con Turborepo. No es un proyecto Vite tradicional — explora la estructura de carpetas para entender cómo se organiza un monorepo.

# 31 — Monorepo con Turborepo

Turborepo es el gestor de monorepos más popular del ecosistema JavaScript. Permite compartir código entre múltiples apps (frontend, backend, admin) con caching inteligente. Aprenderás a estructurar un monorepo con apps y paquetes compartidos.

## Conceptos Clave

### Estructura
```
my-monorepo/
├── apps/
│   ├── web/          # Next.js app
│   └── api/          # Express API
├── packages/
│   ├── ui/           # Componentes compartidos
│   ├── config-eslint/# Config de linting
│   └── types/        # Tipos compartidos
├── package.json
└── turbo.json
```

### Configuración
```json
// turbo.json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "lint": {},
    "test": {}
  }
}
```

### Paquete compartido
```json
// packages/ui/package.json
{
  "name": "@repo/ui",
  "exports": {
    "./button": "./src/Button.tsx",
    "./card": "./src/Card.tsx"
  }
}
```

### Uso desde una app
```json
// apps/web/package.json
{
  "dependencies": {
    "@repo/ui": "workspace:*"
  }
}
```

## ▶️ Cómo ejecutar

```bash
cd 31-turborepo
npm install
npm run dev        # Inicia todas las apps en paralelo
npm run build      # Construye todo con cache
npm run lint       # Linting en todo el monorepo
```
