const API_URL = '/api'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export async function sendMessage(messages, { onToken, signal, model = 'gpt-4o', systemPrompt = '', temperature = 0.7 } = {}) {
  let fullContent = ''
  let attempt = 0
  const maxRetries = 3

  while (attempt < maxRetries) {
    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages, model, systemPrompt, temperature }),
        signal,
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop()

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6).trim()
            if (data === '[DONE]') continue
            try {
              const parsed = JSON.parse(data)
              if (parsed.token) {
                fullContent += parsed.token
                onToken?.(parsed.token, fullContent)
              }
            } catch {
            }
          }
        }
      }

      return fullContent

    } catch (err) {
      if (err.name === 'AbortError') throw err
      attempt++
      if (attempt >= maxRetries) throw err
      await sleep(1000 * attempt)
    }
  }
}

export async function sendRagQuery(documentId, question, { onToken, signal } = {}) {
  let fullContent = ''
  let usedContext = ''

  const response = await fetch(`${API_URL}/rag`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ documentId, question }),
    signal,
  })

  if (!response.ok) throw new Error(`HTTP ${response.status}`)

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop()

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6).trim()
        if (data === '[DONE]') continue
        try {
          const parsed = JSON.parse(data)
          if (parsed.token) {
            fullContent += parsed.token
            onToken?.(parsed.token, fullContent)
          }
          if (parsed.context) {
            usedContext = parsed.context
          }
        } catch {
        }
      }
    }
  }

  return { content: fullContent, context: usedContext }
}
