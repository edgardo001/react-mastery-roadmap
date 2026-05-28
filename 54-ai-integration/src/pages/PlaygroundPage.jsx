import { useState } from 'react'
import { Copy, Check, Play } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { sendMessage } from '../lib/aiClient'

export default function PlaygroundPage() {
  const [systemPrompt, setSystemPrompt] = useState('Eres un asistente útil. Responde en español.')
  const [temperature, setTemperature] = useState(0.7)
  const [model, setModel] = useState('gpt-4o')
  const [maxTokens, setMaxTokens] = useState(2048)
  const [userInput, setUserInput] = useState('')
  const [response, setResponse] = useState('')
  const [rawResponse, setRawResponse] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleRun = async () => {
    if (!userInput.trim() || isLoading) return
    setIsLoading(true)
    setResponse('')
    setRawResponse('')

    try {
      const full = await sendMessage(
        [{ role: 'user', content: userInput }],
        {
          systemPrompt,
          temperature: parseFloat(temperature),
          model,
          onToken: (token, fullContent) => {
            setResponse(fullContent)
            setRawResponse(JSON.stringify({ token, full: fullContent }, null, 2))
          },
        }
      )
      setResponse(full)
    } catch (err) {
      setResponse(`Error: ${err.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(response)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="playground-page">
      <h1>AI Playground</h1>

      <div className="playground-layout">
        <div className="playground-controls">
          <div className="control-group">
            <label>System Prompt</label>
            <textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              rows={4}
            />
          </div>

          <div className="control-group">
            <label>Modelo</label>
            <select value={model} onChange={(e) => setModel(e.target.value)}>
              <option value="gpt-4o">GPT-4o</option>
              <option value="gpt-4o-mini">GPT-4o Mini</option>
              <option value="claude-3-sonnet">Claude 3 Sonnet</option>
            </select>
          </div>

          <div className="control-group">
            <label>Temperatura: {temperature}</label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(e.target.value)}
            />
            <div className="range-labels">
              <span>Preciso (0)</span>
              <span>Creativo (2)</span>
            </div>
          </div>

          <div className="control-group">
            <label>Max Tokens</label>
            <input
              type="number"
              value={maxTokens}
              onChange={(e) => setMaxTokens(parseInt(e.target.value) || 0)}
              min={1}
              max={8192}
            />
          </div>

          <div className="control-group">
            <label>Mensaje</label>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Escribe un mensaje de prueba..."
              rows={3}
            />
            <button className="btn-primary" onClick={handleRun} disabled={isLoading || !userInput.trim()}>
              <Play size={16} /> {isLoading ? 'Generando...' : 'Ejecutar'}
            </button>
          </div>
        </div>

        <div className="playground-output">
          <div className="output-header">
            <h3>Respuesta</h3>
            {response && (
              <button className="copy-btn" onClick={handleCopy}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copiado' : 'Copiar'}
              </button>
            )}
          </div>
          <div className="output-rendered">
            {isLoading && !response ? (
              <div className="loading-dots"><span></span><span></span><span></span></div>
            ) : (
              <ReactMarkdown>{response || 'La respuesta aparecerá aquí...'}</ReactMarkdown>
            )}
          </div>
          <div className="output-raw">
            <h4>Respuesta Raw (JSON)</h4>
            <pre>{rawResponse || 'Esperando respuesta...'}</pre>
          </div>
        </div>
      </div>
    </div>
  )
}
