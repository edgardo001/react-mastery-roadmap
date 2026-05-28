# 42 - Feature Flags

Sistema de gestión de feature flags con panel de administración, persistencia en localStorage y evaluación contextual en React.

## ¿Qué son los Feature Flags?

Los **feature flags** (o feature toggles) son interruptores en código que permiten activar o desactivar funcionalidades sin hacer un deploy. En lugar de lanzar código nuevo a todos los usuarios simultáneamente, se envuelve en una condición que se evalúa en tiempo de ejecución.

```js
if (flagService.isEnabled('newCheckout')) {
  render(<NewCheckout />);
} else {
  render(<OldCheckout />);
}
```

### ¿Por qué son importantes?

| Concepto | Descripción |
|----------|-------------|
| **Kill Switch** | Desactiva una funcionalidad problemática al instante. Sin rollback, sin deploy urgente. |
| **Gradual Rollout** | Lanza al 1% de usuarios, monitorea, sube al 10%, al 50%, al 100%. |
| **A/B Testing** | Muestra variante A a un grupo y variante B a otro. Mide conversión. |
| **Trunk-Based Development** | Mergea código incompleto a `main`. Las flags ocultan lo que no está listo. |

## Tipos de Feature Flags

### Release Toggle
Controla el lanzamiento de nuevas funcionalidades. Son temporales: se crean para un release y se eliminan cuando la funcionalidad está estable al 100%.

```js
// Temporal: existe solo durante el rollout
if (flags.release.newDashboard) {
  render(<NewDashboard />);
}
```

### Experiment Toggle
Usado para A/B testing y experimentos. Permite comparar métricas entre grupos.

```js
// El usuario se asigna a grupo control o experimental
const group = experimentAssign(user.id, 'checkout-redesign');
if (group === 'treatment') {
  render(<NewCheckout />);
}
```

### Ops Toggle
Kill switches para operaciones. Suelen ser permanentes y permiten responder a incidentes.

```js
// Apagar funcionalidad costosa si el servidor está bajo carga
if (!flags.ops.disableSearch) {
  render(<Search />);
}
```

### Permission Toggle
Funcionalidades basadas en el nivel de acceso del usuario (premium, admin, beta).

```js
if (user.plan === 'premium' && flags.permission.exportPDF) {
  render(<ExportButton />);
}
```

## Estrategias de evaluación

### Booleana (on/off)
La más simple. Afecta a todos los usuarios por igual.

```js
if (flags.newDashboard) {
  render(<NewDashboard />);
}
```

### Porcentaje (gradual rollout)
Usa un hash del userId para determinar si está dentro del porcentaje. Así un mismo usuario siempre ve el mismo estado.

```js
function isInPercentage(userId, percentage) {
  const hash = Math.abs(hashCode(userId)) % 100;
  return hash < percentage;
}

// 25% de usuarios ven la beta
if (isInPercentage(user.id, 25)) {
  render(<BetaFeature />);
}
```

### Targeting por grupos
Activa la flag solo para usuarios en ciertos grupos (admin, beta, premium).

```js
const TARGET = ['admin', 'beta'];
if (user.groups.some(g => TARGET.includes(g))) {
  render(<PremiumFeature />);
}
```

### Targeting por usuarios específicos
Lista blanca de usuarios concretos, útil para testing interno.

```js
const ALLOWED = ['user_42', 'user_99', 'dev@company.com'];
if (ALLOWED.includes(user.id) || ALLOWED.includes(user.email)) {
  render(<EarlyAccess />);
}
```

## Implementación local vs Servicios

### Local (almacenamiento en cliente)
- **Ventajas:** sin latencia, sin dependencias externas, funciona offline, ideal para desarrollo
- **Desventajas:** no hay gestión centralizada, no hay auditoría, los cambios no son en tiempo real
- **Cuándo usarlo:** desarrollo, prototipos, apps monousuario

### Servicios externos

| Servicio | Tipo | Características |
|----------|------|-----------------|
| **Unleash** | Open source | Auto-hosted o SaaS. Estrategias por entorno, activación programática, webhooks. SDKs para múltiples lenguajes. |
| **LaunchDarkly** | Enterprise SaaS | SDKs nativos, targeting avanzado, experimentación, auditoría completa, streaming en tiempo real. |
| **Split** | Enterprise SaaS | Foco en experimentación. Métricas integradas, análisis de impacto, paneles de resultados. |

## Mejores prácticas

### Convención de nombres
Usa un formato consistente y jerárquico:

```
feature.area.nombre
release.dashboard.new
ops.search.disable
permission.export.pdf
experiment.checkout.v2
```

### Flag cleanup
- Una vez que una flag está en producción al 100% y estable, elimínala
- El código muerto (rama falsa de una flag permanente) también debe eliminarse
- Revisa flags cada sprint. Más de 10 flags activas simultáneas es una señal de alerta

### Evitar flag hell
Demasiadas flags activas simultáneamente hacen el código imposible de testear y mantener.

Señales de flag hell:
- Combinaciones de flags que crean estados imposibles de predecir
- Flags que dependen de otras flags
- Más de 10 flags activas en el mismo ciclo de vida
- Flags sin fecha de expiración

### Defaults seguros
Las flags deben desactivar la funcionalidad por defecto (opt-in), no activarla (opt-out). Así, si el servicio de flags falla, la funcionalidad se apaga.

```js
// Seguro: si flagService falla, la feature se oculta
if (flagService.isEnabled('newFeature')) { ... }

// Inseguro: si flagService falla, la feature se muestra a todos
if (!flagService.isEnabled('newFeature')) { ... }
```

### Testing con flags
- Prueba todas las combinaciones relevantes de flags
- Usa una matriz de flags en tests unitarios
- Verifica que los defaults sean correctos
- Prueba el comportamiento cuando el servicio de flags no responde

## Proyecto: Admin Panel de Feature Flags

Esta aplicación React demo implementa:

- **4 flags de ejemplo** con diferentes tipos (booleana, porcentaje, targeting)
- **Panel admin** con toggle switches, sliders y selectores de grupos
- **Evaluación contextual** basada en usuario simulado (userId + grupos)
- **FlagGuard** componente declarativo para renderizado condicional
- **useFlag hook** para evaluación programática
- **Export/Import JSON** para compartir configuraciones entre entornos
- **Persistencia** en localStorage con carga automática al iniciar

### Estructura del proyecto

```
42-feature-flags/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── stores/
    │   └── flagStore.js
    ├── components/
    │   ├── Navbar.jsx
    │   └── FlagGuard.jsx
    └── pages/
        ├── HomePage.jsx
        ├── AdminPage.jsx
        └── DemoPage.jsx
```

### FlagStore API

| Método | Descripción |
|--------|-------------|
| `loadFlags()` | Carga flags desde localStorage |
| `updateFlag(key, config)` | Actualiza la configuración de una flag |
| `isEnabled(key, context)` | Evalúa si la flag está activa para un contexto |
| `resetFlags()` | Restaura las flags por defecto |
| `exportFlags()` | Exporta configuración a JSON string |
| `importFlags(json)` | Importa configuración desde JSON string |

### Uso de FlagGuard

```jsx
import FlagGuard from './components/FlagGuard';
import { useFlag } from './components/FlagGuard';

// Componente declarativo
<FlagGuard flag="newDashboard" fallback={<OldDashboard />}>
  <NewDashboard />
</FlagGuard>

// Hook programático
function MyComponent() {
  const betaEnabled = useFlag('betaSearch', { userId: 'user_1', groups: ['admin'] });
  return betaEnabled ? <BetaSearch /> : <StableSearch />;
}
```

### Flags por defecto

| Flag | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `newDashboard` | booleana | off | Nuevo diseño del dashboard |
| `darkMode` | booleana | on | Modo oscuro global |
| `betaSearch` | porcentaje (50%) | on | Motor de búsqueda experimental |
| `premiumFeature` | targeting (admin, beta) | on | Funcionalidades premium |

## Cómo ejecutar

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de la build
npm run preview
```

## Ejercicios prácticos

### 1. Kill Switch
Agrega una flag booleana `maintenanceMode` que, cuando esté activa, muestre una página de mantenimiento en lugar del contenido normal de cualquier ruta.

### 2. Rollout gradual
Crea una flag `newCheckout` de tipo porcentual. Verifica que distintos userIds reciben comportamientos diferentes. Implementa un botón para regenerar el userId y comprobar el cambio.

### 3. Flag compuesta
Implementa una flag que solo se active si se cumplen dos condiciones: el usuario pertenece al grupo `admin` **y** el hash de su userId está por debajo del 30%. Combina targeting y porcentaje.

### 4. Persistencia remota
Reemplaza localStorage con un fetch a una API REST mock (puedes usar json-server o un mockServiceWorker). La app debe cargar flags desde la API y persistir los cambios.

### 5. Analytics
Agrega un contador que registre cuántas veces se evaluó cada flag y desde qué componente o página. Muestra las estadísticas en una tabla en el panel de admin.

---

Creado para el módulo 42 del plan de estudios de React Avanzado.
