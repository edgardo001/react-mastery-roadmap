import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Code, PenTool, GraduationCap, Bug, Building2, Plus, X, Save } from 'lucide-react'

const DEFAULT_PRESETS = [
  {
    id: 'code-reviewer',
    name: 'Code Reviewer',
    icon: 'Code',
    description: 'Revisa código y sugiere mejoras',
    systemPrompt: 'Eres un revisor de código senior. Analiza el código proporcionado y sugiere mejoras en seguridad, rendimiento, legibilidad y mejores prácticas. Responde en español.',
  },
  {
    id: 'tech-writer',
    name: 'Technical Writer',
    icon: 'PenTool',
    description: 'Redacta documentación técnica clara',
    systemPrompt: 'Eres un escritor técnico profesional. Crea documentación clara, concisa y bien estructurada. Usa ejemplos prácticos. Responde en español.',
  },
  {
    id: 'tutor',
    name: 'Tutor',
    icon: 'GraduationCap',
    description: 'Explica conceptos paso a paso',
    systemPrompt: 'Eres un tutor paciente. Explica conceptos complejos de forma sencilla, con analogías y ejemplos. Adapta tu explicación al nivel del estudiante. Responde en español.',
  },
  {
    id: 'debug-assistant',
    name: 'Debug Assistant',
    icon: 'Bug',
    description: 'Ayuda a depurar errores',
    systemPrompt: 'Eres un experto en depuración. Analiza errores, identifica causas raíz y sugiere soluciones. Explica por qué ocurre el error y cómo prevenirlo. Responde en español.',
  },
  {
    id: 'architect',
    name: 'Architecture Advisor',
    icon: 'Building2',
    description: 'Consejos de arquitectura de software',
    systemPrompt: 'Eres un arquitecto de software con experiencia. Ofrece consejos sobre diseño de sistemas, patrones arquitectónicos, escalabilidad y decisiones técnicas. Responde en español.',
  },
]

const ICONS = { Code, PenTool, GraduationCap, Bug, Building2 }

export default function PresetsPage() {
  const [presets, setPresets] = useState(() => {
    try {
      const saved = localStorage.getItem('ai-presets')
      return saved ? JSON.parse(saved) : DEFAULT_PRESETS
    } catch {
      return DEFAULT_PRESETS
    }
  })
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', icon: 'Code', description: '', systemPrompt: '' })
  const navigate = useNavigate()

  useEffect(() => {
    localStorage.setItem('ai-presets', JSON.stringify(presets))
  }, [presets])

  const handleUse = (preset) => {
    navigate(`/?preset=${encodeURIComponent(preset.systemPrompt)}`)
  }

  const handleCreate = () => {
    if (!form.name.trim() || !form.systemPrompt.trim()) return
    const newPreset = {
      ...form,
      id: Date.now().toString(),
    }
    setPresets((prev) => [...prev, newPreset])
    setForm({ name: '', icon: 'Code', description: '', systemPrompt: '' })
    setShowForm(false)
  }

  const handleDelete = (id) => {
    setPresets((prev) => prev.filter((p) => p.id !== id))
  }

  const handleEdit = (preset) => {
    setForm(preset)
    setShowForm(true)
    handleDelete(preset.id)
  }

  return (
    <div className="presets-page">
      <div className="presets-header">
        <h1>Biblioteca de Presets</h1>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} /> Nuevo Preset
        </button>
      </div>

      {showForm && (
        <div className="preset-form">
          <h3>Crear / Editar Preset</h3>
          <input placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Descripción" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })}>
            <option value="Code">Code</option>
            <option value="PenTool">PenTool</option>
            <option value="GraduationCap">GraduationCap</option>
            <option value="Bug">Bug</option>
            <option value="Building2">Building2</option>
          </select>
          <textarea
            placeholder="System prompt..."
            value={form.systemPrompt}
            onChange={(e) => setForm({ ...form, systemPrompt: e.target.value })}
            rows={4}
          />
          <div className="form-actions">
            <button className="btn-primary" onClick={handleCreate}><Save size={16} /> Guardar</button>
            <button className="btn-secondary" onClick={() => setShowForm(false)}><X size={16} /> Cancelar</button>
          </div>
        </div>
      )}

      <div className="presets-grid">
        {presets.map((preset) => {
          const Icon = ICONS[preset.icon] || Code
          return (
            <div key={preset.id} className="preset-card">
              <div className="preset-icon"><Icon size={24} /></div>
              <h3>{preset.name}</h3>
              <p>{preset.description}</p>
              <div className="preset-prompt-preview">
                <strong>System Prompt:</strong>
                <p>{preset.systemPrompt}</p>
              </div>
              <div className="preset-actions">
                <button className="btn-primary" onClick={() => handleUse(preset)}>Usar</button>
                <button className="btn-secondary" onClick={() => handleEdit(preset)}>Editar</button>
                <button className="btn-danger" onClick={() => handleDelete(preset.id)}>Eliminar</button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
