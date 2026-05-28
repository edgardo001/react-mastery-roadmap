import { useState } from 'react'
import { User, Bot, Copy, Check } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

export default function ChatMessage({ message }) {
  const [copied, setCopied] = useState(false)
  const isUser = message.role === 'user'

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`chat-message ${isUser ? 'user' : 'assistant'}`}>
      <div className="message-avatar">
        {isUser ? <User size={18} /> : <Bot size={18} />}
      </div>
      <div className="message-bubble">
        <div className="message-header">
          <span className="message-role">{isUser ? 'Tú' : 'Asistente AI'}</span>
          <div className="message-meta">
            {message.timestamp && (
              <span className="message-time">
                {new Date(message.timestamp).toLocaleTimeString()}
              </span>
            )}
            <button className="copy-btn" onClick={handleCopy} title="Copiar">
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        </div>
        <div className="message-content">
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '')
                  const codeStr = String(children).replace(/\n$/, '')
                  if (!inline && match) {
                    return (
                      <div className="code-block">
                        <div className="code-lang">{match[1]}</div>
                        <pre><code {...props}>{codeStr}</code></pre>
                      </div>
                    )
                  }
                  if (!inline) {
                    return (
                      <div className="code-block">
                        <pre><code {...props}>{codeStr}</code></pre>
                      </div>
                    )
                  }
                  return <code className="inline-code" {...props}>{children}</code>
                },
              }}
            >
              {message.content || ''}
            </ReactMarkdown>
          )}
        </div>
      </div>
    </div>
  )
}
