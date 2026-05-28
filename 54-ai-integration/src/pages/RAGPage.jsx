import { useState, useRef, useEffect } from 'react'
import { FileText, Send, BookOpen } from 'lucide-react'
import { sendRagQuery } from '../lib/aiClient'
import ReactMarkdown from 'react-markdown'

const DOCUMENTS = [
  {
    id: 'react-docs',
    title: 'Documentación de React',
    content: `React es una biblioteca de JavaScript para construir interfaces de usuario.
Los componentes son la base de React. Un componente es una función que retorna JSX.
El estado (state) se maneja con el hook useState. Los efectos secundarios con useEffect.
React utiliza un Virtual DOM para optimizar las actualizaciones del DOM real.
Los hooks permiten usar estado y otras características sin escribir clases.
useContext permite compartir datos entre componentes sin prop drilling.
useReducer es alternativa a useState para lógica de estado compleja.`,
  },
  {
    id: 'js-guide',
    title: 'Guía de JavaScript',
    content: `JavaScript es un lenguaje de programación de alto nivel e interpretado.
Los closures son funciones que recuerdan el ámbito en el que fueron creadas.
El event loop maneja la ejecución asíncrona con callbacks, promesas y async/await.
Las promesas representan un valor futuro. async/await es azúcar sintáctico sobre promesas.
El destructuring permite extraer valores de arrays y objetos de forma concisa.
Los módulos ES6 (import/export) permiten organizar código en archivos separados.`,
  },
  {
    id: 'css-ref',
    title: 'Referencia CSS',
    content: `CSS (Cascading Style Sheets) describe cómo se renderizan los elementos HTML.
Flexbox es un modelo de layout unidimensional ideal para componentes UI.
Grid es un sistema de layout bidimensional para páginas completas.
Las variables CSS (custom properties) permiten reutilizar valores en la hoja de estilos.
Media queries permiten aplicar estilos condicionales según el dispositivo.
CSS Modules y CSS-in-JS son estrategias para estilos encapsulados en componentes.`,
  },
]

export default function RAGPage() {
  const [selectedDoc, setSelectedDoc] = useState(DOCUMENTS[0])
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [usedContext, setUsedContext] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleAsk = async () => {
    if (!question.trim() || isLoading) return

    const userMsg = { role: 'user', content: question, timestamp: Date.now() }
    const assistantMsg = { role: 'assistant', content: '', timestamp: Date.now() }
    setMessages((prev) => [...prev, userMsg, assistantMsg])
    setIsLoading(true)
    setUsedContext('')

    try {
      const { content, context } = await sendRagQuery(selectedDoc.id, question, {
        onToken: (token, full) => {
          setMessages((prev) => {
            const updated = [...prev]
            updated[updated.length - 1] = { ...updated[updated.length - 1], content: full }
            return updated
          })
        },
      })
      setUsedContext(context)
      setMessages((prev) => {
        const updated = [...prev]
        updated[updated.length - 1] = { ...updated[updated.length - 1], content }
        return updated
      })
    } catch (err) {
      setMessages((prev) => prev.slice(0, -1))
    } finally {
      setIsLoading(false)
      setQuestion('')
    }
  }

  return (
    <div className="rag-page">
      <div className="rag-header">
        <h1><BookOpen size={20} /> Preguntas sobre Documentos</h1>
        <p>Selecciona un documento y haz preguntas sobre su contenido (RAG simulado)</p>
      </div>

      <div className="rag-layout">
        <div className="rag-sidebar">
          <h3>Documentos</h3>
          {DOCUMENTS.map((doc) => (
            <button
              key={doc.id}
              className={`doc-card ${selectedDoc.id === doc.id ? 'active' : ''}`}
              onClick={() => setSelectedDoc(doc)}
            >
              <FileText size={16} />
              <span>{doc.title}</span>
            </button>
          ))}
          <div className="doc-preview">
            <h4>Contenido del documento:</h4>
            <p>{selectedDoc.content}</p>
          </div>
        </div>

        <div className="rag-chat">
          <div className="rag-messages">
            {messages.length === 0 && (
              <div className="rag-empty">
                <p>Haz una pregunta sobre "{selectedDoc.title}"</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`rag-message ${msg.role}`}>
                <div className="rag-bubble">
                  {msg.role === 'user' ? <p>{msg.content}</p> : <ReactMarkdown>{msg.content || ''}</ReactMarkdown>}
                </div>
              </div>
            ))}
            {usedContext && (
              <div className="rag-context-info">
                <strong>Contexto utilizado:</strong>
                <p>{usedContext}</p>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="rag-input">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
              placeholder="Haz una pregunta sobre el documento..."
              disabled={isLoading}
            />
            <button onClick={handleAsk} disabled={!question.trim() || isLoading}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
