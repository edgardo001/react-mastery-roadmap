import { useState, useMemo, useCallback } from 'react'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  Cell,
} from 'recharts'
import KpiCard from '../components/KpiCard'
import DateRangeFilter from '../components/DateRangeFilter'
import ChartCard from '../components/ChartCard'
import {
  generateDailySales,
  generateMonthlyRevenue,
  generateProductCategories,
  generateUserGrowth,
  generateRegionalData,
} from '../data/salesData'

const COLORS = ['#7c7cff', '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6b6b']
const RADAR_COLORS = ['#7c7cff', '#ff6b9d']

function formatCurrency(n) {
  return '$' + n.toLocaleString('es-ES', { maximumFractionDigits: 0 })
}

function formatNumber(n) {
  return n.toLocaleString('es-ES', { maximumFractionDigits: 0 })
}

export default function DashboardPage() {
  const [range, setRange] = useState({ start: null, end: null })

  const salesData = useMemo(() => generateDailySales(90), [])
  const monthlyData = useMemo(() => generateMonthlyRevenue(12), [])
  const categories = useMemo(() => generateProductCategories(), [])
  const userGrowth = useMemo(() => generateUserGrowth(12), [])
  const regionalData = useMemo(() => generateRegionalData(), [])

  const filteredSales = useMemo(() => {
    if (!range.start || !range.end) return salesData
    return salesData.filter(d => {
      const date = new Date(d.date)
      return date >= range.start && date <= range.end
    })
  }, [salesData, range])

  const totals = useMemo(() => {
    const revenue = filteredSales.reduce((s, d) => s + d.revenue, 0)
    const orders = filteredSales.reduce((s, d) => s + d.orders, 0)
    const customers = filteredSales.reduce((s, d) => s + d.customers, 0)
    const rate = orders > 0 ? (customers / orders) * 100 : 0
    const revenueChange = ((revenue - 350000) / 350000) * 100
    return { revenue, orders, customers, rate, revenueChange }
  }, [filteredSales])

  const exportChart = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    const svg = el.querySelector('svg')
    if (!svg) return
    const svgData = new XMLSerializer().serializeToString(svg)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.onload = () => {
      canvas.width = img.width * 2
      canvas.height = img.height * 2
      ctx.scale(2, 2)
      ctx.fillStyle = '#0f0f1a'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0)
      const link = document.createElement('a')
      link.download = `${id}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    }
    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)))
  }, [])

  return (
    <div>
      <div className="page-header">
        <h1>Dashboard Ejecutivo</h1>
        <p>Panel de indicadores clave de rendimiento y visualización de datos</p>
      </div>

      <DateRangeFilter onChange={setRange} />

      <div className="kpi-grid">
        <KpiCard label="Ingresos Totales" value={formatCurrency(totals.revenue)} change={totals.revenueChange} changeType={totals.revenueChange >= 0 ? 'positive' : 'negative'} />
        <KpiCard label="Órdenes" value={formatNumber(Math.round(totals.orders))} change={5.2} changeType="positive" />
        <KpiCard label="Clientes" value={formatNumber(Math.round(totals.customers))} change={3.8} changeType="positive" />
        <KpiCard label="Tasa Conversión" value={totals.rate.toFixed(1)} unit="%" change={-1.2} changeType="negative" />
      </div>

      <div className="charts-grid">
        <ChartCard title="Ingresos Diarios" onExport={() => exportChart('chart-revenue')}>
          <div id="chart-revenue">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={filteredSales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" />
                <XAxis dataKey="date" tick={{ fill: '#888', fontSize: 11 }} interval="preserveStartEnd" />
                <YAxis tick={{ fill: '#888', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
                <Legend />
                <Line type="monotone" dataKey="revenue" stroke="#7c7cff" strokeWidth={2} dot={false} name="Ingresos" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Ingresos vs Gastos Mensuales" onExport={() => exportChart('chart-bar')}>
          <div id="chart-bar">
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
          </div>
        </ChartCard>

        <ChartCard title="Ventas por Categoría" onExport={() => exportChart('chart-pie')}>
          <div id="chart-pie">
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={categories}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categories.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Crecimiento de Usuarios" onExport={() => exportChart('chart-area')}>
          <div id="chart-area">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={userGrowth}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c7cff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#7c7cff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" />
                <XAxis dataKey="month" tick={{ fill: '#888', fontSize: 11 }} />
                <YAxis tick={{ fill: '#888', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
                <Legend />
                <Area type="monotone" dataKey="users" stroke="#7c7cff" fill="url(#colorUsers)" strokeWidth={2} name="Usuarios" />
                <Area type="monotone" dataKey="activeUsers" stroke="#6bcb77" fill="none" strokeWidth={2} name="Activos" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Rendimiento Regional" onExport={() => exportChart('chart-radar')}>
          <div id="chart-radar">
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={regionalData}>
                <PolarGrid stroke="#2a2a4a" />
                <PolarAngleAxis dataKey="region" tick={{ fill: '#888', fontSize: 11 }} />
                <PolarRadiusAxis tick={{ fill: '#888', fontSize: 10 }} />
                <Radar dataKey="sales" stroke={RADAR_COLORS[0]} fill={RADAR_COLORS[0]} fillOpacity={0.3} name="Ventas" />
                <Radar dataKey="target" stroke={RADAR_COLORS[1]} fill={RADAR_COLORS[1]} fillOpacity={0.3} name="Meta" />
                <Legend />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>
    </div>
  )
}
