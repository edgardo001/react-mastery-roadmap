import { useState, useRef, useEffect } from 'react'
import { Trash2 } from 'lucide-react'
import { useChat } from '../hooks/useChat'
import ChatMessage from '../components/ChatMessage'
import ChatInput from '../components/ChatInput'
import SuggestionChips from '../components/SuggestionChips'

export default function ChatPage() {
  const { messages, isLoading, error, sendMessage, stopGeneration, clearMessages } = useChat()
  const [streamingContent, setStreamingContent] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamingContent])

  const handleSend = (content) => {
    setStreamingContent('')
    sendMessage(content)
  }

  const handleSuggestion = (text) => {
    handleSend(text)
  }

  return (
    <div className="chat-page">
      <div className="chat-header">
        <h1>Chat con AI</h1>
        {messages.length > 0 && (
          <button className="btn-clear" onClick={clearMessages}>
            <Trash2 size={16} /> Limpiar
          </button>
        )}
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <div className="empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h2>¿En qué puedo ayudarte?</h2>
            <p>Escribe un mensaje o selecciona una sugerencia</p>
            <SuggestionChips onSelect={handleSuggestion} />
          </div>
        ) : (
          <>
            {messages.map((msg, i) => (
              <ChatMessage key={i} message={msg} />
            ))}
            {isLoading && messages[messages.length - 1]?.content === '' && (
              <div className="loading-dots">
                <span></span><span></span><span></span>
              </div>
            )}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {error && <div className="error-bar">{error}</div>}

      <ChatInput onSend={handleSend} onStop={stopGeneration} isLoading={isLoading} />
    </div>
  )
}
