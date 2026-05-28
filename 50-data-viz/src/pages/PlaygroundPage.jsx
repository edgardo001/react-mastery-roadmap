import { useState, useMemo } from 'react'
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell,
} from 'recharts'
import { generateDailySales, generateUserGrowth, generateProductCategories } from '../data/salesData'

const COLORS = ['#7c7cff', '#ff6b9d', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6b6b']
const THEMES = {
  púrpura: ['#7c7cff', '#9d9dff', '#bdbdff'],
  rosa: ['#ff6b9d', '#ff8db0', '#ffb0c4'],
  dorado: ['#ffd93d', '#ffe066', '#ffe88a'],
  verde: ['#6bcb77', '#8dd897', '#afe5b7'],
  arcoíris: ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#7c7cff'],
}

function generateCode(chartType, dataSource, opts) {
  const dataMap = { sales: 'data', users: 'userData', products: 'catData' }
  const ds = dataMap[dataSource]

  if (chartType === 'line') {
    return `<LineChart data={${ds}}>
  ${opts.grid ? '<CartesianGrid strokeDasharray="3 3" />' : ''}
  <XAxis dataKey="${dataSource === 'products' ? 'name' : dataSource === 'users' ? 'month' : 'date'}" />
  <YAxis />
  ${opts.tooltip ? '<Tooltip />' : ''}
  ${opts.legend ? '<Legend />' : ''}
  <Line type="monotone" dataKey="${dataSource === 'products' ? 'value' : dataSource === 'users' ? 'users' : 'revenue'}"
    stroke="#7c7cff" strokeWidth={2} ${opts.animate ? 'isAnimationActive' : ''} />
</LineChart>`
  }

  if (chartType === 'bar') {
    return `<BarChart data={${ds}}>
  ${opts.grid ? '<CartesianGrid strokeDasharray="3 3" />' : ''}
  <XAxis dataKey="${dataSource === 'products' ? 'name' : dataSource === 'users' ? 'month' : 'date'}" />
  <YAxis />
  ${opts.tooltip ? '<Tooltip />' : ''}
  ${opts.legend ? '<Legend />' : ''}
  <Bar dataKey="${dataSource === 'products' ? 'value' : dataSource === 'users' ? 'users' : 'revenue'}"
    fill="#7c7cff" ${opts.animate ? 'isAnimationActive' : ''} />
</BarChart>`
  }

  if (chartType === 'pie') {
    return `<PieChart>
  <Pie data={${ds}} dataKey="value" nameKey="name" label
    ${opts.animate ? 'isAnimationActive' : ''}>
    {${ds}.map((_, i) => <Cell fill={COLORS[i]} />)}
  </Pie>
  ${opts.tooltip ? '<Tooltip />' : ''}
  ${opts.legend ? '<Legend />' : ''}
</PieChart>`
  }

  if (chartType === 'area') {
    return `<AreaChart data={${ds}}>
  ${opts.grid ? '<CartesianGrid strokeDasharray="3 3" />' : ''}
  <XAxis dataKey="${dataSource === 'products' ? 'name' : dataSource === 'users' ? 'month' : 'date'}" />
  <YAxis />
  ${opts.tooltip ? '<Tooltip />' : ''}
  ${opts.legend ? '<Legend />' : ''}
  <Area type="monotone" dataKey="${dataSource === 'products' ? 'value' : dataSource === 'users' ? 'users' : 'revenue'}"
    stroke="#7c7cff" fill="#7c7cff" fillOpacity={0.3}
    ${opts.animate ? 'isAnimationActive' : ''} />
</AreaChart>`
  }

  return ''
}

export default function PlaygroundPage() {
  const [chartType, setChartType] = useState('line')
  const [dataSource, setDataSource] = useState('sales')
  const [opts, setOpts] = useState({ grid: true, tooltip: true, legend: true, animate: true })
  const [theme, setTheme] = useState('púrpura')

  const salesData = useMemo(() => generateDailySales(30), [])
  const userData = useMemo(() => generateUserGrowth(12), [])
  const catData = useMemo(() => generateProductCategories(), [])

  const dataMap = { sales: salesData, users: userData, products: catData }
  const activeData = dataMap[dataSource]

  const themeColors = THEMES[theme] || THEMES.púrpura

  function toggleOpt(key) {
    setOpts(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const renderChart = () => {
    const common = { data: activeData }
    const grid = opts.grid ? <CartesianGrid strokeDasharray="3 3" stroke="#2a2a4a" /> : null
    const tooltip = opts.tooltip ? <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2a2a4a', borderRadius: 8 }} /> : null
    const legend = opts.legend ? <Legend /> : null
    const anim = opts.animate

    const xKey = dataSource === 'products' ? 'name' : dataSource === 'users' ? 'month' : 'date'
    const yKey = dataSource === 'products' ? 'value' : dataSource === 'users' ? 'users' : 'revenue'

    if (chartType === 'line') {
      return (
        <LineChart {...common}>
          {grid}
          <XAxis dataKey={xKey} tick={{ fill: '#888', fontSize: 11 }} />
          <YAxis tick={{ fill: '#888', fontSize: 11 }} />
          {tooltip}
          {legend}
          <Line type="monotone" dataKey={yKey} stroke={themeColors[0]} strokeWidth={2} dot={false} isAnimationActive={anim} name="Valor" />
        </LineChart>
      )
    }

    if (chartType === 'bar') {
      return (
        <BarChart {...common}>
          {grid}
          <XAxis dataKey={xKey} tick={{ fill: '#888', fontSize: 11 }} />
          <YAxis tick={{ fill: '#888', fontSize: 11 }} />
          {tooltip}
          {legend}
          <Bar dataKey={yKey} fill={themeColors[0]} isAnimationActive={anim} name="Valor" radius={[4, 4, 0, 0]} />
        </BarChart>
      )
    }

    if (chartType === 'pie') {
      return (
        <PieChart>
          <Pie
            data={dataSource === 'products' ? catData : catData}
            dataKey="value"
            nameKey="name"
            cx="50%" cy="50%"
            outerRadius={100}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            isAnimationActive={anim}
          >
            {activeData.map((_, i) => (
              <Cell key={i} fill={themeColors[i % themeColors.length]} />
            ))}
          </Pie>
          {tooltip}
          {legend}
        </PieChart>
      )
    }

    if (chartType === 'area') {
      return (
        <AreaChart {...common}>
          {grid}
          <XAxis dataKey={xKey} tick={{ fill: '#888', fontSize: 11 }} />
          <YAxis tick={{ fill: '#888', fontSize: 11 }} />
          {tooltip}
          {legend}
          <Area type="monotone" dataKey={yKey} stroke={themeColors[0]} fill={themeColors[0]} fillOpacity={0.3} isAnimationActive={anim} name="Valor" />
        </AreaChart>
      )
    }

    return null
  }

  const code = generateCode(chartType, dataSource, opts)

  return (
    <div>
      <div className="page-header">
        <h1>Playground</h1>
        <p>Constructor interactivo de gráficos — prueba configuraciones en vivo</p>
      </div>

      <div className="playground-layout">
        <div className="playground-controls">
          <h3>Controles</h3>

          <div className="control-group">
            <label>Tipo de gráfico</label>
            <select value={chartType} onChange={e => setChartType(e.target.value)}>
              <option value="line">Líneas</option>
              <option value="bar">Barras</option>
              <option value="pie">Pastel</option>
              <option value="area">Área</option>
            </select>
          </div>

          <div className="control-group">
            <label>Fuente de datos</label>
            <select value={dataSource} onChange={e => setDataSource(e.target.value)}>
              <option value="sales">Ventas diarias</option>
              <option value="users">Usuarios</option>
              <option value="products">Categorías</option>
            </select>
          </div>

          <div className="control-group">
            <label>Tema de color</label>
            <select value={theme} onChange={e => setTheme(e.target.value)}>
              {Object.keys(THEMES).map(t => (
                <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label>Opciones</label>
            <div className="control-toggle">
              <input type="checkbox" checked={opts.grid} onChange={() => toggleOpt('grid')} id="opt-grid" />
              <label htmlFor="opt-grid">Mostrar cuadrícula</label>
            </div>
            <div className="control-toggle">
              <input type="checkbox" checked={opts.tooltip} onChange={() => toggleOpt('tooltip')} id="opt-tooltip" />
              <label htmlFor="opt-tooltip">Mostrar tooltip</label>
            </div>
            <div className="control-toggle">
              <input type="checkbox" checked={opts.legend} onChange={() => toggleOpt('legend')} id="opt-legend" />
              <label htmlFor="opt-legend">Mostrar leyenda</label>
            </div>
            <div className="control-toggle">
              <input type="checkbox" checked={opts.animate} onChange={() => toggleOpt('animate')} id="opt-animate" />
              <label htmlFor="opt-animate">Animación</label>
            </div>
          </div>
        </div>

        <div className="playground-preview">
          <h3 style={{ color: '#fff', marginBottom: 16 }}>Vista Previa</h3>
          <ResponsiveContainer width="100%" height={320}>
            {renderChart()}
          </ResponsiveContainer>

          <div className="playground-code">
            <h4 style={{ color: '#888', fontSize: '0.85rem', marginBottom: 8 }}>Código generado:</h4>
            <pre className="code-block"><code>{code}</code></pre>
          </div>
        </div>
      </div>
    </div>
  )
}
