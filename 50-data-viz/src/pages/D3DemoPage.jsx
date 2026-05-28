import { useRef, useEffect, useState } from 'react'
import * as d3 from 'd3'

function D3BarChart() {
  const svgRef = useRef()
  const [tooltip, setTooltip] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const data = [
      { label: 'Ene', value: 45 },
      { label: 'Feb', value: 62 },
      { label: 'Mar', value: 38 },
      { label: 'Abr', value: 71 },
      { label: 'May', value: 55 },
      { label: 'Jun', value: 88 },
      { label: 'Jul', value: 93 },
      { label: 'Ago', value: 67 },
      { label: 'Sep', value: 49 },
      { label: 'Oct', value: 82 },
      { label: 'Nov', value: 74 },
      { label: 'Dic', value: 95 },
    ]

    const width = 600
    const height = 300
    const margin = { top: 20, right: 20, bottom: 30, left: 40 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)

    svg.selectAll('*').remove()

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    const xScale = d3.scaleBand()
      .domain(data.map(d => d.label))
      .range([0, innerWidth])
      .padding(0.2)

    const yScale = d3.scaleLinear()
      .domain([0, d3.max(data, d => d.value) * 1.1])
      .range([innerHeight, 0])

    const colorScale = d3.scaleSequential()
      .domain([0, data.length - 1])
      .interpolator(d3.interpolateRgbBasis(['#4d96ff', '#7c7cff', '#ff6b9d']))

    g.selectAll('rect')
      .data(data)
      .join('rect')
      .attr('class', 'd3-bar')
      .attr('x', d => xScale(d.label))
      .attr('y', d => yScale(d.value))
      .attr('width', xScale.bandwidth())
      .attr('height', d => innerHeight - yScale(d.value))
      .attr('fill', (_, i) => colorScale(i))
      .attr('rx', 4)
      .on('mouseover', (event, d) => {
        setTooltip(`${d.label}: ${d.value}%`)
        setTooltipPos({ x: event.offsetX, y: event.offsetY - 10 })
      })
      .on('mouseout', () => setTooltip(null))

    g.append('g')
      .attr('class', 'd3-axis')
      .call(d3.axisLeft(yScale).ticks(5))

    g.append('g')
      .attr('class', 'd3-axis')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale))

    g.selectAll('.d3-axis text')
      .attr('fill', '#888')
    g.selectAll('.d3-axis path, .d3-axis line')
      .attr('stroke', '#2a2a4a')
  }, [])

  return (
    <div style={{ position: 'relative' }}>
      <div className="d3-svg-container">
        <svg ref={svgRef}></svg>
      </div>
      {tooltip && (
        <div className="d3-tooltip" style={{ left: tooltipPos.x, top: tooltipPos.y }}>
          {tooltip}
        </div>
      )}
    </div>
  )
}

function D3ScatterPlot() {
  const svgRef = useRef()
  const [tooltip, setTooltip] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const data = Array.from({ length: 40 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 5,
      group: Math.floor(Math.random() * 3),
    }))

    const width = 600
    const height = 300
    const margin = { top: 20, right: 20, bottom: 30, left: 40 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)

    svg.selectAll('*').remove()

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    const xScale = d3.scaleLinear()
      .domain([0, 100])
      .range([0, innerWidth])

    const yScale = d3.scaleLinear()
      .domain([0, 100])
      .range([innerHeight, 0])

    const colorScale = d3.scaleOrdinal()
      .domain([0, 1, 2])
      .range(['#7c7cff', '#ff6b9d', '#6bcb77'])

    g.selectAll('circle')
      .data(data)
      .join('circle')
      .attr('class', 'd3-dot')
      .attr('cx', d => xScale(d.x))
      .attr('cy', d => yScale(d.y))
      .attr('r', d => d.size / 3)
      .attr('fill', d => colorScale(d.group))
      .attr('opacity', 0.7)
      .attr('stroke', 'none')
      .on('mouseover', (event, d) => {
        setTooltip(`x: ${d.x.toFixed(1)}, y: ${d.y.toFixed(1)}`)
        setTooltipPos({ x: event.offsetX, y: event.offsetY - 10 })
      })
      .on('mouseout', () => setTooltip(null))

    g.append('g')
      .attr('class', 'd3-axis')
      .call(d3.axisLeft(yScale).ticks(5))

    g.append('g')
      .attr('class', 'd3-axis')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale))

    g.append('text')
      .attr('class', 'd3-label')
      .attr('x', innerWidth / 2)
      .attr('y', innerHeight + margin.bottom - 4)
      .text('Eje X')

    g.append('text')
      .attr('class', 'd3-label')
      .attr('x', -innerHeight / 2)
      .attr('y', -margin.left + 12)
      .attr('transform', 'rotate(-90)')
      .text('Eje Y')
  }, [])

  return (
    <div style={{ position: 'relative' }}>
      <div className="d3-svg-container">
        <svg ref={svgRef}></svg>
      </div>
      {tooltip && (
        <div className="d3-tooltip" style={{ left: tooltipPos.x, top: tooltipPos.y }}>
          {tooltip}
        </div>
      )}
    </div>
  )
}

export default function D3DemoPage() {
  return (
    <div>
      <div className="page-header">
        <h1>Demos de D3.js</h1>
        <p>Gráficos construidos directamente con D3.js — escalas, ejes, SVG, data joins</p>
      </div>

      <div className="d3-demo">
        <div className="d3-demo-section">
          <h2>Gráfico de Barras con D3</h2>
          <p className="demo-desc">
            Construido con <code>d3.scaleBand</code>, <code>d3.scaleLinear</code>, <code>d3.axisBottom</code>, <code>d3.axisLeft</code>.
            Los datos se unen al DOM con <code>data().join()</code>. Colores con <code>d3.scaleSequential</code>.
          </p>
          <D3BarChart />
          <pre className="code-block"><code>{`// Conceptos D3 usados:
d3.scaleBand()    // Escala ordinal para barras
d3.scaleLinear()  // Escala numérica continua
d3.axisLeft()     // Eje Y
d3.axisBottom()   // Eje X
selection.join()  // Data join (enter + update + exit)
d3.select().on('mouseover', ...)  // Eventos`}</code></pre>
        </div>

        <div className="d3-demo-section">
          <h2>Dispersión (Scatter) con D3</h2>
          <p className="demo-desc">
            <code>d3.scaleOrdinal</code> para colores por grupo, efectos hover con transiciones CSS.
            Tooltip posicionado manualmente con estado de React.
          </p>
          <D3ScatterPlot />
          <pre className="code-block"><code>{`// Conceptos D3 usados:
d3.scaleOrdinal()     // Escala categórica para colores
d3.selectAll('circle')
  .data(data)
  .join('circle')     // Data join
  .attr('cx', ...)
  .attr('cy', ...)
  .attr('r', ...)

// Interactividad
.on('mouseover', handler)
.on('mouseout', handler)`}</code></pre>
        </div>

        <div className="d3-demo-section">
          <h2>Explicación: Conceptos Clave de D3</h2>
          <div style={{ display: 'grid', gap: 16, marginTop: 12 }}>
            {[
              {
                title: 'Escalas (Scales)',
                desc: 'Mapean datos a píxeles. d3.scaleLinear para numérico, d3.scaleBand para ordinal, d3.scaleOrdinal para colores.',
              },
              {
                title: 'Ejes (Axes)',
                desc: 'd3.axisBottom/Left/Right/Top generan automáticamente ticks y líneas basados en una escala.',
              },
              {
                title: 'SVG',
                desc: 'D3 manipula elementos SVG (rect, circle, path, g, text). Cada gráfico es un documento SVG.',
              },
              {
                title: 'Data Joins',
                desc: '.data().join() sincroniza datos con elementos DOM: crea, actualiza o elimina según los datos.',
              },
              {
                title: 'Transiciones',
                desc: 'd3.transition() permite animar cambios entre estados: .transition().duration(500).attr(...)',
              },
              {
                title: 'Eventos',
                desc: 'D3 usa .on("mouseover", fn) para interactividad. Combinado con React state para tooltips.',
              },
            ].map(item => (
              <div key={item.title} style={{ background: '#12121e', borderRadius: 8, padding: '12px 16px' }}>
                <strong style={{ color: '#7c7cff' }}>{item.title}</strong>
                <p style={{ color: '#aaa', fontSize: '0.9rem', marginTop: 4 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
