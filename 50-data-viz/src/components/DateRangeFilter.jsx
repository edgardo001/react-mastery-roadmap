import { useState } from 'react'

const presets = [
  { label: '7d', days: 7 },
  { label: '30d', days: 30 },
  { label: '90d', days: 90 },
  { label: '1y', days: 365 },
  { label: 'Todo', days: null },
]

function toDateInput(d) {
  return d.toISOString().slice(0, 10)
}

export default function DateRangeFilter({ onChange }) {
  const [active, setActive] = useState('30d')
  const [custom, setCustom] = useState(false)
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')

  function handlePreset(p) {
    setActive(p.label)
    setCustom(false)
    const now = new Date()
    if (p.days === null) {
      onChange({ start: null, end: null })
    } else {
      const s = new Date(now)
      s.setDate(s.getDate() - p.days)
      onChange({ start: s, end: now })
    }
  }

  function handleCustom() {
    setCustom(true)
    setActive('')
    if (start && end) {
      onChange({ start: new Date(start), end: new Date(end) })
    }
  }

  return (
    <div className="date-filter">
      {presets.map(p => (
        <button
          key={p.label}
          className={`filter-btn ${active === p.label ? 'active' : ''}`}
          onClick={() => handlePreset(p)}
        >
          {p.label}
        </button>
      ))}
      <button
        className={`filter-btn ${custom ? 'active' : ''}`}
        onClick={handleCustom}
      >
        Personalizado
      </button>
      {custom && (
        <div className="custom-range">
          <input type="date" value={start} onChange={e => setStart(e.target.value)} />
          <span>—</span>
          <input type="date" value={end} onChange={e => setEnd(e.target.value)} />
          <button className="filter-btn" onClick={handleCustom}>Aplicar</button>
        </div>
      )}
    </div>
  )
}
