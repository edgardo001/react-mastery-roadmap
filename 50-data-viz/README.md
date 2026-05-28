# 50 - Visualización de Datos con Recharts y D3.js

Dashboard ejecutivo y galería de gráficos para aplicaciones empresariales con React, Recharts y D3.js.

## ¿Por qué es importante la visualización de datos en la empresa?

En entornos empresariales, los datos sin visualizar son solo números en una tabla. La visualización transforma datos brutos en **información accionable**:

- **Dashboards ejecutivos**: Resumen visual de KPIs para toma de decisiones rápida.
- **Reportes dinámicos**: Gráficos que se actualizan en tiempo real con filtros interactivos.
- **Detección de tendencias**: Patrones y anomalías visibles al instante.
- **Comunicación efectiva**: Una gráfica bien diseñada comunica más que mil palabras.

## Recharts vs D3.js vs Otras Librerías

### Recharts
**Declarativo, construido sobre React, ideal para dashboards rápidos.**

```jsx
<LineChart data={data}>
  <XAxis dataKey="date" />
  <YAxis />
  <Tooltip />
  <Line type="monotone" dataKey="revenue" stroke="#7c7cff" />
</LineChart>
```

**Ventajas:**
- API 100% React-friendly (componentes JSX)
- ResponsiveContainer para gráficos adaptables
- Animaciones integradas
- Tooltips, leyendas, grids incluidos
- Ideal para 80% de casos de uso empresarial

### D3.js
**Imperativo, control total sobre SVG, máxima flexibilidad.**

```js
const svg = d3.select('svg')
const xScale = d3.scaleBand().domain(data.map(d => d.label)).range([0, width])
svg.selectAll('rect')
  .data(data)
  .join('rect')
  .attr('x', d => xScale(d.label))
  .attr('y', d => yScale(d.value))
```

**Ventajas:**
- Control total sobre cada elemento SVG
- Escalas, ejes, transiciones, geografías
- Sin dependencia de React (funciona con cualquier framework)
- Ideal para visualizaciones muy personalizadas

### ¿Cuándo usar Cuál?

| Escenario | Recomendación |
|-----------|---------------|
| Dashboard estándar con KPIs | Recharts |
| Gráfico muy personalizado | D3.js |
| Mapa geográfico | D3.js + TopoJSON |
| Grandes volúmenes de datos (10k+) | D3.js (sin Virtual DOM) |
| Prototipo rápido | Recharts |
| Animaciones complejas | D3.js |
| Accesibilidad nativa | Recharts (ariaLabels) |

### Otras alternativas
- **Chart.js**: Buena para proyectos que no usan React, canvas-based
- **Victory**: Similar a Recharts, más configurable pero menos popular
- **Nivo**: Basado en D3, con componentes React, buena opción intermedia
- **Apache ECharts**: Muy completo, ideal para China-market, soporte de grandes datos

## Tipos de Gráfico

### LineChart (Líneas)
Tendencias temporales. Usa `Line` + `XAxis` + `YAxis` + `CartesianGrid`.

```jsx
<LineChart data={dailySales}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="date" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Line type="monotone" dataKey="revenue" stroke="#7c7cff" strokeWidth={2} />
</LineChart>
```

### BarChart (Barras)
Comparación entre categorías. Soporta apilado con `stackId`.

```jsx
<BarChart data={monthlyData}>
  <Bar dataKey="revenue" fill="#7c7cff" />
  <Bar dataKey="expenses" fill="#ff6b9d" />
</BarChart>
```

### PieChart (Pastel)
Proporciones de un todo. Usa `Cell` para colores individuales.

```jsx
<PieChart>
  <Pie data={categories} dataKey="value" nameKey="name" label>
    {categories.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
  </Pie>
</PieChart>
```

### AreaChart (Área)
Similar a líneas pero con área rellena. Soporta degradados SVG.

```jsx
<AreaChart data={userGrowth}>
  <defs>
    <linearGradient id="colorU" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#7c7cff" stopOpacity={0.3}/>
      <stop offset="95%" stopColor="#7c7cff" stopOpacity={0}/>
    </linearGradient>
  </defs>
  <Area type="monotone" dataKey="users" stroke="#7c7cff" fill="url(#colorU)" />
</AreaChart>
```

### RadarChart (Radar)
Comparación multidimensional. Usa `PolarGrid`, `PolarAngleAxis`, `PolarRadiusAxis`.

```jsx
<RadarChart data={regionalData}>
  <PolarGrid />
  <PolarAngleAxis dataKey="region" />
  <PolarRadiusAxis />
  <Radar dataKey="sales" stroke="#7c7cff" fill="#7c7cff" fillOpacity={0.3} />
</RadarChart>
```

### ScatterChart (Dispersión / Burbuja)
Correlación entre variables. Con `ZAxis` para tamaño de burbuja.

```jsx
<ScatterChart>
  <XAxis dataKey="revenue" />
  <YAxis dataKey="orders" />
  <ZAxis dataKey="customers" range={[50, 400]} />
  <Scatter data={data} fill="#7c7cff" />
</ScatterChart>
```

### ComposedChart (Combinado)
Mezcla tipos (barras + línea) en un solo gráfico.

```jsx
<ComposedChart data={monthlyData}>
  <Bar dataKey="revenue" fill="#7c7cff" />
  <Line type="monotone" dataKey="profit" stroke="#6bcb77" />
</ComposedChart>
```

## Gráficos Responsivos

Usa `ResponsiveContainer` para que los gráficos se adapten al contenedor:

```jsx
<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>...</LineChart>
</ResponsiveContainer>
```

## Tooltips, Leyendas y Animaciones

```jsx
<Tooltip
  contentStyle={{
    background: '#1a1a2e',
    border: '1px solid #2a2a4a',
    borderRadius: 8,
  }}
/>
<Legend />
<Line isAnimationActive={true} animationDuration={800} />
```

## Layout de Dashboard con CSS Grid

```css
.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 20px;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}
```

## Consideraciones de Rendimiento

- **React.memo**: Envuelve componentes de gráficos pesados con `React.memo` para evitar re-renders.
- **useMemo**: Cachea datos transformados para evitar recalcular en cada render.
- **Grandes datasets (>10k puntos)**: Considera usar D3.js directamente (sin Virtual DOM) o agrega datos (downsampling).
- **isAnimationActive**: Desactiva animaciones en gráficos con muchos datos.
- **PureComponent**: Recharts ya usa PureComponent internamente, pero los contenedores padres deben evitar re-renders innecesarios.

```jsx
const memoizedData = useMemo(() => expensiveTransform(rawData), [rawData])
const MemoChart = React.memo(({ data }) => (
  <LineChart data={data}>...</LineChart>
))
```

## Accesibilidad en Gráficos

```jsx
<LineChart data={data} aria-label="Gráfico de ingresos mensuales">
  <Line
    dataKey="revenue"
    aria-label="Línea de ingresos"
    stroke="#7c7cff"
  />
</LineChart>
```

Buenas prácticas:
- Usa `aria-label` en el contenedor del gráfico
- Proporciona resumen textual alternativo
- Usa patrones además de colores para distinguir series
- Asegura contraste suficiente en tooltips y leyendas
- Soporta navegación por teclado en filtros e interactividad

## Proyecto: Dashboard Ejecutivo

El proyecto incluye:

1. **KPIs**: Tarjetas con Total Revenue, Orders, Customers, Conversion Rate con flechas de cambio porcentual
2. **6 tipos de gráfico**: Line, Bar, Pie, Area, Radar, Scatter
3. **Filtro de fechas**: 7d, 30d, 90d, 1y, Personalizado
4. **Exportación a PNG**: Botón en cada tarjeta
5. **Tema oscuro**: Diseño clean y profesional
6. **Responsive**: Adaptable a móvil, tablet y escritorio
7. **Galería individual**: Cada gráfico con código de ejemplo
8. **Demos D3.js**: Barras y scatter construidos con D3
9. **Playground**: Constructor interactivo con opciones en vivo

## Ejercicios Prácticos

### Ejercicio 1: Añadir Sparkline
Agrega un mini LineChart dentro de cada KpiCard que muestre la tendencia de los últimos 7 días.

### Ejercicio 2: Nuevo Tipo de Gráfico
Implementa un Treemap (usando `recharts` Treemap) en la galería de ChartsPage con datos de categorías de producto.

### Ejercicio 3: Tema Personalizado
Agrega un selector de tema en el Navbar que cambie los colores de todos los gráficos del dashboard (usa React Context).

### Ejercicio 4: Datos en Tiempo Real
Simula datos en vivo en el dashboard: cada 3 segundos agrega un nuevo punto al LineChart y desplaza los anteriores (usa `useEffect` + `setInterval`).

### Ejercicio 5: Exportar Dashboard Completo
Implementa `html2canvas` para exportar todo el dashboard como PNG, no solo gráficos individuales.

## Cómo Ejecutar

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

## Rutas

| Ruta | Página |
|------|--------|
| `/` | Dashboard Ejecutivo |
| `/charts` | Galería de gráficos individuales |
| `/d3-demo` | Demos interactivos de D3.js |
| `/playground` | Constructor interactivo de gráficos |

## Stack

- React 19 + React Router 7
- Recharts 2.15 — Gráficos declarativos
- D3.js 7.9 — Visualización de bajo nivel
- Vite 6 — Build tool
