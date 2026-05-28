import { useMemo } from 'react'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  RadarChart, Radar, ScatterChart, Scatter, ComposedChart,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Cell, ZAxis,
} from 'recharts'
import ChartCard from '../components/ChartCard'
import {
  generateDailySales,
  generateMonthlyRevenue,
  generateProductCategories,
  generateUserGrowth,
  generateRegionalData,
} from '../data/salesData'

const COLORS = ['#7c7cff', '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6b6b']

function code(str) {
  return str
}

const LINE_CODE = `<LineChart data={data}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="date" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Line type="monotone" dataKey="revenue" stroke="#7c7cff" />
</LineChart>`

const BAR_CODE = `<BarChart data={data}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="month" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Bar dataKey="revenue" fill="#7c7cff" />
  <Bar dataKey="expenses" fill="#ff6b9d" />
</BarChart>`

const PIE_CODE = `<PieChart>
  <Pie data={data} dataKey="value" nameKey="name" label>
    {data.map((_, i) => <Cell fill={COLORS[i]} />)}
  </Pie>
  <Tooltip />
  <Legend />
</PieChart>`

const AREA_CODE = `<AreaChart data={data}>
  <defs>
    <linearGradient id="colorU" x1="0" y1="0" x2="0" y2="1">
      <stop offset="5%" stopColor="#7c7cff" stopOpacity={0.3}/>
      <stop offset="95%" stopColor="#7c7cff" stopOpacity={0}/>
    </linearGradient>
  </defs>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="month" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Area type="monotone" dataKey="users" stroke="#7c7cff" fill="url(#colorU)" />
</AreaChart>`

const RADAR_CODE = `<RadarChart data={data}>
  <PolarGrid />
  <PolarAngleAxis dataKey="region" />
  <PolarRadiusAxis />
  <Radar dataKey="sales" stroke="#7c7cff" fill="#7c7cff" fillOpacity={0.3} />
  <Radar dataKey="target" stroke="#ff6b9d" fill="#ff6b9d" fillOpacity={0.3} />
  <Legend />
</RadarChart>`

const SCATTER_CODE = `<ScatterChart>
  <CartesianGrid />
  <XAxis dataKey="revenue" />
  <YAxis dataKey="orders" />
  <ZAxis dataKey="customers" range={[50, 400]} />
  <Tooltip />
  <Legend />
  <Scatter data={data} fill="#7c7cff" />
</ScatterChart>`

const COMPOSED_CODE = `<ComposedChart data={data}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="month" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Bar dataKey="revenue" fill="#7c7cff" />
  <Line type="monotone" dataKey="profit" stroke="#6bcb77" strokeWidth={2} />
</ComposedChart>`

export default function ChartsPage() {
  const salesData = useMemo(() => generateDailySales(30), [])
  const monthlyData = useMemo(() => generateMonthlyRevenue(12), [])
  const categories = useMemo(() => generateProductCategories(), [])
  const userGrowth = useMemo(() => generateUserGrowth(12), [])
  const regionalData = useMemo(() => generateRegionalData(), [])

  const scatterData = useMemo(() =>
    salesData.map(d => ({ revenue: d.revenue, orders: d.orders, customers: d.customers, date: d.date }))
  , [salesData])

  return (
    <div>
      <div className="page-header">
        <h1>Galería de Gráficos</h1>
        <p>Cada tipo de gráfico de Recharts con código de ejemplo</p>
      </div>

      <div className="charts-grid single">
        <div className="gallery-section">
          <h2>LineChart</h2>
          <p className="section-desc">Ideal para mostrar tendencias a lo largo del tiempo. Usa <code>Line</code> + <code>XAxis</code> + <code>YAxis</code>.</p>
          <ChartCard title="Ingresos Diarios (LineChart)">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" />
                <XAxis dataKey="date" tick={{ fill: '#888', fontSize: 11 }} />
                <YAxis tick={{ fill: '#888', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#7c7cff" strokeWidth={2} dot={false} name="Ingresos" />
                <Line type="monotone" dataKey="orders" stroke="#ffd93d" strokeWidth={2} dot={false} name="Órdenes" />
              </LineChart>
            </ResponsiveContainer>
            <pre className="code-block"><code>{LINE_CODE}</code></pre>
          </ChartCard>
        </div>

        <div className="gallery-section">
          <h2>BarChart (Apilado)</h2>
          <p className="section-desc">Compara valores entre categorías. Se apilan con <code>stackId</code>.</p>
          <ChartCard title="Ingresos vs Gastos (BarChart)">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" />
                <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 11 }} />
                <YAxis tick={{ fill: '#888', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
                <Legend />
                <Bar dataKey="revenue" fill="#7c7cff" name="Ingresos" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#ff6b9d" name="Gastos" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <pre className="code-block"><code>{BAR_CODE}</code></pre>
          </ChartCard>
        </div>

        <div className="gallery-section">
          <h2>PieChart</h2>
          <p className="section-desc">Muestra proporciones de un todo. Usa <code>Cell</code> para colores individuales.</p>
          <ChartCard title="Ventas por Categoría (PieChart)">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categories}
                  dataKey="value"
                  nameKey="name"
                  cx="50%" cy="50%"
                  outerRadius={100}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categories.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            <pre className="code-block"><code>{PIE_CODE}</code></pre>
          </ChartCard>
        </div>

        <div className="gallery-section">
          <h2>AreaChart (Gradiente)</h2>
          <p className="section-desc">Similar al LineChart pero con área rellena. Soporta degradados SVG.</p>
          <ChartCard title="Crecimiento de Usuarios (AreaChart)">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={userGrowth}>
                <defs>
                  <linearGradient id="galleryArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c7cff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7c7cff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" />
                <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 11 }} />
                <YAxis tick={{ fill: '#888', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
                <Legend />
                <Area type="monotone" dataKey="users" stroke="#7c7cff" fill="url(#galleryArea)" strokeWidth={2} name="Usuarios" />
                <Area type="monotone" dataKey="activeUsers" stroke="#6bcb77" fill="none" strokeWidth={2} name="Activos" />
              </AreaChart>
            </ResponsiveContainer>
            <pre className="code-block"><code>{AREA_CODE}</code></pre>
          </ChartCard>
        </div>

        <div className="gallery-section">
          <h2>RadarChart</h2>
          <p className="section-desc">Compara múltiples variables en un eje radial. Bueno para rendimiento multidimensional.</p>
          <ChartCard title="Rendimiento Regional (RadarChart)">
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={regionalData}>
                <PolarGrid stroke="#2a2a4a" />
                <PolarAngleAxis dataKey="region" tick={{ fill: '#888', fontSize: 11 }} />
                <PolarRadiusAxis tick={{ fill: '#888', fontSize: 10 }} />
                <Radar dataKey="sales" stroke="#7c7cff" fill="#7c7cff" fillOpacity={0.3} name="Ventas" />
                <Radar dataKey="target" stroke="#ff6b9d" fill="#ff6b9d" fillOpacity={0.3} name="Meta" />
                <Legend />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
              </RadarChart>
            </ResponsiveContainer>
            <pre className="code-block"><code>{RADAR_CODE}</code></pre>
          </ChartCard>
        </div>

        <div className="gallery-section">
          <h2>ScatterChart (Burbuja)</h2>
          <p className="section-desc">Muestra correlación entre dos variables. Con <code>ZAxis</code> para tamaño de burbuja.</p>
          <ChartCard title="Ingresos vs Órdenes (ScatterChart)">
            <ResponsiveContainer width="100%" height={280}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" />
                <XAxis dataKey="revenue" tick={{ fill: '#888', fontSize: 11 }} name="Ingresos" />
                <YAxis dataKey="orders" tick={{ fill: '#888', fontSize: 11 }} name="Órdenes" />
                <ZAxis dataKey="customers" range={[50, 400]} name="Clientes" />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} cursor={{ strokeDasharray: '3 3' }} />
                <Legend />
                <Scatter data={scatterData} fill="#7c7cff" name="Ventas" />
              </ScatterChart>
            </ResponsiveContainer>
            <pre className="code-block"><code>{SCATTER_CODE}</code></pre>
          </ChartCard>
        </div>

        <div className="gallery-section">
          <h2>ComposedChart</h2>
          <p className="section-desc">Combina tipos de gráfico (barras + línea) en un solo chart.</p>
          <ChartCard title="Ingresos y Ganancia (ComposedChart)">
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" />
                <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 11 }} />
                <YAxis tick={{ fill: '#888', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
                <Legend />
                <Bar dataKey="revenue" fill="#7c7cff" name="Ingresos" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="profit" stroke="#6bcb77" strokeWidth={2} name="Ganancia" dot={{ fill: '#6bcb77' }} />
              </ComposedChart>
            </ResponsiveContainer>
            <pre className="code-block"><code>{COMPOSED_CODE}</code></pre>
          </ChartCard>
        </div>
      </div>
    </div>
  )
}
