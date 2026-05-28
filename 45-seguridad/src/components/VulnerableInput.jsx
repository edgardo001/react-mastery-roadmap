import { useState } from 'react'

export default function VulnerableInput({ label, placeholder }) {
  const [input, setInput] = useState('')
  const [submitted, setSubmitted] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(input)
  }

  return (
    <div className="card danger">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span className="badge danger">PELIGROSO</span>
        <strong style={{ color: '#f85149' }}>dangerouslySetInnerHTML</strong>
      </div>
      <p style={{ color: '#f85149', fontSize: '0.85rem', marginBottom: 12 }}>
        ⚠️ Este componente renderiza HTML sin sanitizar. <strong>NO USES ESTO EN PRODUCCIÓN.</strong>
        Cualquier script malicioso ingresado se ejecutará en el navegador.
      </p>
      <form onSubmit={handleSubmit}>
        <label style={{ display: 'block', marginBottom: 6, fontSize: '0.9rem' }}>{label || 'Input vulnerable:'}</label>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={placeholder || '<img src=x onerror=alert(1)>'}
          style={{ borderColor: '#f85149' }}
        />
        <button type="submit" style={{ background: '#f85149' }}>Renderizar (PELIGROSO)</button>
      </form>
      {submitted && (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: '0.8rem', color: '#f85149', marginBottom: 4 }}>
            ⚠️ SALIDA PELIGROSA (innerHTML):
          </div>
          <div
            className="demo-output"
            style={{ borderColor: '#f85149' }}
            dangerouslySetInnerHTML={{ __html: submitted }}
          />
        </div>
      )}
    </div>
  )
}
