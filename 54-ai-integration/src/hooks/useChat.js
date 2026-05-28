import { useState, useRef, useCallback, useEffect } from 'react'
import { sendMessage } from '../lib/aiClient'

const STORAGE_KEY = 'ai-chat-messages'

export function useChat() {
  const [messages, setMessages] = useState(() => loadMessages())
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const abortRef = useRef(null)

  useEffect(() => {
    saveMessages(messages)
  }, [messages])

  const sendUserMessage = useCallback(async (content, options = {}) => {
    setError(null)
    const userMsg = { role: 'user', content, timestamp: Date.now() }
    setMessages((prev) => [...prev, userMsg])
    setIsLoading(true)

    const assistantMsg = { role: 'assistant', content: '', timestamp: Date.now() }
    setMessages((prev) => [...prev, assistantMsg])

    const controller = new AbortController()
    abortRef.current = controller

    try {
      const fullContent = await sendMessage(
        [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
        {
          onToken: (token) => {
            setMessages((prev) => {
              const updated = [...prev]
              const last = { ...updated[updated.length - 1], content: updated[updated.length - 1].content + token }
              updated[updated.length - 1] = last
              return updated
            })
          },
          signal: controller.signal,
          ...options,
        }
      )

      setMessages((prev) => {
        const updated = [...prev]
        updated[updated.length - 1] = { ...updated[updated.length - 1], content: fullContent }
        return updated
      })
    } catch (err) {
      if (err.name === 'AbortError') {
        setMessages((prev) => {
          const updated = [...prev]
          if (updated[updated.length - 1]?.role === 'assistant' && updated[updated.length - 1].content === '') {
            updated.pop()
          }
          return updated
        })
      } else {
        setError(err.message)
        setMessages((prev) => prev.slice(0, -1))
      }
    } finally {
      setIsLoading(false)
      abortRef.current = null
    }
  }, [messages])

  const stopGeneration = useCallback(() => {
    abortRef.current?.abort()
  }, [])

  const clearMessages = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return {
    messages,
    isLoading,
    error,
    sendMessage: sendUserMessage,
    stopGeneration,
    clearMessages,
    setMessages,
  }
}

function loadMessages() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function saveMessages(messages) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
  } catch {
  }
}
