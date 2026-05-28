import { useState } from 'react'
import DOMPurify from 'dompurify'
import { preventXSS } from '../lib/security'

export default function SafeInput({ mode = 'react', label, placeholder }) {
  const [input, setInput] = useState('')
  const [submitted, setSubmitted] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(input)
  }

  const sanitized = mode === 'dompurify' ? DOMPurify.sanitize(submitted) : preventXSS(submitted)
  const modeLabel = mode === 'dompurify' ? 'DOMPurify.sanitize' : 'React escaping + preventXSS()'
  const modeDesc = mode === 'dompurify'
    ? 'DOMPurify elimina etiquetas peligrosas y permite solo HTML seguro.'
    : 'React escapa el output por defecto (JSX). Además usamos preventXSS() para higienizar.'

  return (
    <div className="card success">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span className="badge success">SEGURO</span>
        <strong style={{ color: '#3fb950' }}>{modeLabel}</strong>
      </div>
      <p style={{ color: '#3fb950', fontSize: '0.85rem', marginBottom: 12 }}>
        ✅ {modeDesc}
      </p>
      <form onSubmit={handleSubmit}>
        <label style={{ display: 'block', marginBottom: 6, fontSize: '0.9rem' }}>{label || 'Input seguro:'}</label>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={placeholder || '<img src=x onerror=alert(1)>'}
          style={{ borderColor: '#3fb950' }}
        />
        <button type="submit" style={{ background: '#3fb950' }}>Renderizar (Seguro)</button>
      </form>
      {submitted && (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: '0.8rem', color: '#3fb950', marginBottom: 4 }}>
            ✅ SALIDA SEGURA:
          </div>
          <div
            className="demo-output"
            style={{ borderColor: '#3fb950' }}
            dangerouslySetInnerHTML={{ __html: sanitized }}
          />
        </div>
      )}
    </div>
  )
}
