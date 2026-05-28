# 54 - Integración de AI/LLM en React

Módulo educativo sobre integración de modelos de lenguaje (LLMs) en aplicaciones React: llamadas a APIs, streaming de respuestas, y patrones RAG.

---

## Tabla de Contenidos

1. [Patrones de Integración LLM](#1-patrones-de-integración-llm)
2. [OpenAI API - Chat Completions](#2-openai-api---chat-completions)
3. [Claude API (Anthropic)](#3-claude-api-anthropic)
4. [Streaming de Respuestas](#4-streaming-de-respuestas)
5. [RAG - Retrieval-Augmented Generation](#5-rag---retrieval-augmented-generation)
6. [Prompt Engineering para UI](#6-prompt-engineering-para-ui)
7. [Rate Limiting, Error Handling y Retry](#7-rate-limiting-error-handling-y-retry)
8. [Seguridad - Nunca expongas API Keys](#8-seguridad---nunca-expongas-api-keys)
9. [Proyecto: AI Chat Assistant](#9-proyecto-ai-chat-assistant)
10. [Ejercicios Prácticos](#10-ejercicios-prácticos)
11. [Cómo Ejecutar](#11-cómo-ejecutar)

---

## 1. Patrones de Integración LLM

### Llamada Directa desde el Frontend (NO recomendada)

```js
// ❌ MAL: API key expuesta en el bundle
const API_KEY = 'sk-proj-...' // visible en el código fuente

fetch('https://api.openai.com/v1/chat/completions', {
  headers: { Authorization: `Bearer ${API_KEY}` }
})
```

**Problemas:**
- La API key queda expuesta en el bundle de JavaScript
- Cualquier usuario puede verla en DevTools
- No hay control sobre el uso (alguien podría robarla y usarla)
- No puedes implementar rate limiting desde el frontend

### Proxy a través de un Backend (RECOMENDADO)

```js
// ✅ BIEN: El frontend llama a tu servidor, no directamente a OpenAI
fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages })
})
```

**Ventajas:**
- La API key está en el servidor, nunca en el bundle
- Puedes implementar autenticación, rate limiting, logging
- Puedes cachear respuestas
- Control total sobre qué modelos y parámetros están disponibles

### Arquitectura Recomendada

```
[React App] → [Proxy Server] → [OpenAI / Claude API]
     ↑               ↑
  Sin API key    API key segura
```

---

## 2. OpenAI API - Chat Completions

### Endpoint Principal

```
POST https://api.openai.com/v1/chat/completions
```

### Request Body

```json
{
  "model": "gpt-4o",
  "messages": [
    { "role": "system", "content": "Eres un asistente útil." },
    { "role": "user", "content": "¿Qué es React?" }
  ],
  "temperature": 0.7,
  "max_tokens": 1000
}
```

### Parámetros Clave

| Parámetro | Descripción | Rango |
|-----------|-------------|-------|
| `model` | Modelo a usar | gpt-4o, gpt-4o-mini, gpt-4-turbo |
| `temperature` | Creatividad de la respuesta | 0.0 - 2.0 |
| `max_tokens` | Máximo de tokens en la respuesta | 1 - 128,000 |
| `top_p` | Nucleus sampling alternativo | 0.0 - 1.0 |
| `frequency_penalty` | Penaliza repetición de tokens | -2.0 - 2.0 |
| `presence_penalty` | Penaliza repetición de temas | -2.0 - 2.0 |

### Response

```json
{
  "id": "chatcmpl-...",
  "choices": [{
    "index": 0,
    "message": {
      "role": "assistant",
      "content": "React es una biblioteca de JavaScript..."
    }
  }],
  "usage": {
    "prompt_tokens": 25,
    "completion_tokens": 100,
    "total_tokens": 125
  }
}
```

### Código en el Servidor Proxy

```js
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

app.post('/api/chat', async (req, res) => {
  const { messages, model, systemPrompt, temperature } = req.body

  const completion = await openai.chat.completions.create({
    model: model || 'gpt-4o',
    messages: [
      { role: 'system', content: systemPrompt || 'Eres un asistente útil.' },
      ...messages
    ],
    temperature: temperature || 0.7,
    stream: true,
  })

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
  })

  for await (const chunk of completion) {
    const token = chunk.choices[0]?.delta?.content || ''
    if (token) {
      res.write(`data: ${JSON.stringify({ token })}\n\n`)
    }
  }

  res.write('data: [DONE]\n\n')
  res.end()
})
```

---

## 3. Claude API (Anthropic)

### Endpoint Principal

```
POST https://api.anthropic.com/v1/messages
```

### Request Body

```json
{
  "model": "claude-3-sonnet-20240229",
  "max_tokens": 1024,
  "system": "Eres un asistente útil.",
  "messages": [
    { "role": "user", "content": "¿Qué es React?" }
  ]
}
```

### Cabeceras Requeridas

```js
headers: {
  'x-api-key': process.env.ANTHROPIC_API_KEY,
  'anthropic-version': '2023-06-01',
  'content-type': 'application/json'
}
```

### Código en el Servidor Proxy

```js
app.post('/api/chat-claude', async (req, res) => {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-3-sonnet-20240229',
      max_tokens: 1024,
      stream: true,
      messages: req.body.messages,
    }),
  })

  const reader = response.body.getReader()
  const decoder = new TextDecoder()

  // Claude usa un formato SSE diferente
  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    const chunk = decoder.decode(value)
    const lines = chunk.split('\n')

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = JSON.parse(line.slice(6))
        if (data.type === 'content_block_delta') {
          res.write(`data: ${JSON.stringify({ token: data.delta.text })}\n\n`)
        }
      }
    }
  }
})
```

### Diferencias OpenAI vs Claude

| Aspecto | OpenAI | Claude |
|---------|--------|--------|
| Formato API | `chat/completions` | `/v1/messages` |
| Auth Header | `Authorization: Bearer` | `x-api-key` |
| System prompt | En `messages` como role `system` | Campo separado `system` |
| Streaming | `stream: true` response directamente | `stream: true` con eventos `content_block_delta` |
| Modelos | gpt-4o, gpt-4o-mini, gpt-4-turbo | claude-3-opus, claude-3-sonnet, claude-3-haiku |

---

## 4. Streaming de Respuestas

### ¿Por qué Streaming?

- **UX superior**: El usuario ve el texto generarse en tiempo real
- **Menor latencia percibida**: El primer token aparece en milisegundos
- **Feedback inmediato**: El usuario sabe que el sistema está funcionando

### Server-Sent Events (SSE)

Formato de streaming basado en HTTP. El servidor envía eventos con el formato:

```
data: {"token": "React"}

data: {"token": " es"}

data: {"token": " una"}

data: [DONE]
```

### Fetch + ReadableStream (Frontend)

```js
async function sendMessage(messages, onToken) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  })

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop() // guardar línea incompleta

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6).trim()
        if (data === '[DONE]') continue

        const parsed = JSON.parse(data)
        if (parsed.token) {
          onToken(parsed.token)
        }
      }
    }
  }
}
```

### AbortController - Cancelar Peticiones

```js
const controller = new AbortController()

// Iniciar petición
fetch('/api/chat', {
  signal: controller.signal,
  // ...
})

// Cancelar
controller.abort()
```

### Renderizado Token por Token en React

```jsx
function ChatMessage({ message }) {
  return (
    <div className="message">
      {message.role === 'assistant' ? (
        <ReactMarkdown>{message.content}</ReactMarkdown>
      ) : (
        <p>{message.content}</p>
      )}
    </div>
  )
}
```

---

## 5. RAG - Retrieval-Augmented Generation

### ¿Qué es RAG?

RAG combina **recuperación de información** (Retrieval) con **generación de texto** (Generation). Permite que un LLM responda preguntas basándose en documentos específicos sin necesidad de fine-tuning.

### Flujo Completo de RAG

```
1. Preparación (offline):
   Documento → Chunks → Embeddings → Vector DB

2. Consulta (online):
   Pregunta → Embedding → Vector Search → Top-K chunks

3. Generación:
   Contexto + Pregunta → LLM → Respuesta
```

### Embeddings

Los embeddings son representaciones vectoriales del texto. Convierten palabras/oraciones en arrays de números que capturan significado semántico.

```js
// OpenAI Embeddings API
const response = await openai.embeddings.create({
  model: 'text-embedding-3-small',
  input: '¿Qué es React?',
})

const vector = response.data[0].embedding
// [0.023, -0.045, 0.012, ...] 1536 dimensiones
```

### Vector Search (Búsqueda por Similitud)

```js
function cosineSimilarity(a, b) {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0)
  const normA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0))
  const normB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0))
  return dot / (normA * normB)
}

// Buscar los chunks más similares a la pregunta
const results = chunks
  .map(chunk => ({
    chunk,
    similarity: cosineSimilarity(questionEmbedding, chunk.embedding)
  }))
  .sort((a, b) => b.similarity - a.similarity)
  .slice(0, 3)
```

### Context Injection

```js
const prompt = `
Contexto relevante:
${results.map(r => r.chunk.text).join('\n---\n')}

Pregunta del usuario: ${question}

Instrucciones:
- Responde basándote ÚNICAMENTE en el contexto proporcionado
- Si no encuentras la respuesta en el contexto, di "No tengo suficiente información"
- Sé preciso y conciso
`
```

### RAG Simulado (Mock) - Este Proyecto

En este proyecto, simulamos RAG sin una base de datos vectorial real:

1. Tenemos 3 documentos precargados
2. Buscamos palabras clave de la pregunta en el documento
3. Inyectamos las secciones relevantes como contexto
4. Devolvemos una respuesta mock basada en el documento

### Stack RAG Recomendado para Producción

| Componente | Opciones |
|-----------|----------|
| Embeddings | OpenAI `text-embedding-3-small`, Cohere, HuggingFace |
| Vector DB | Pinecone, Weaviate, Qdrant, pgvector |
| LLM | GPT-4o, Claude 3, Llama 3 |
| Orquestación | LangChain, LlamaIndex |

---

## 6. Prompt Engineering para UI

### Principios para Prompts en Aplicaciones Web

#### 1. System Prompt Claro y Específico

```js
const systemPrompt = `Eres un asistente de programación experto.

REGLAS:
- Responde SIEMPRE en español
- Incluye ejemplos de código cuando sea relevante
- Si no sabes la respuesta, dilo honestamente
- Sé conciso pero completo
- Usa formato markdown para estructura`
```

#### 2. Contexto Dinámico

```js
const messages = [
  {
    role: 'system',
    content: `Contexto actual del usuario:
- Página: ${currentPage}
- Historial: ${recentActions.join(', ')}
- Preferencia: ${userPreferences.theme}

${systemPrompt}`
  },
  ...chatMessages,
  { role: 'user', content: userInput }
]
```

#### 3. Few-Shot Prompting

```js
const messages = [
  { role: 'system', content: 'Traduce código JavaScript a Python.' },
  {
    role: 'user',
    content: 'JS: const sum = (a, b) => a + b'
  },
  {
    role: 'assistant',
    content: 'Python: def sum(a, b): return a + b'
  },
  // Few-shot examples
  {
    role: 'user',
    content: 'JS: const numbers = [1,2,3].map(x => x * 2)'
  },
  {
    role: 'assistant',
    content: 'Python: numbers = [x * 2 for x in [1, 2, 3]]'
  },
  // Actual user input
  { role: 'user', content: userInput }
]
```

#### 4. Output Formatting

```js
const systemPrompt = `Responde en el siguiente formato JSON:
{
  "summary": "resumen breve",
  "steps": ["paso 1", "paso 2"],
  "code": "ejemplo de código si aplica",
  "difficulty": "beginner|intermediate|advanced"
}`
```

### Estrategias Avanzadas

| Técnica | Descripción | Cuándo usarla |
|---------|-------------|---------------|
| Chain-of-Thought | "Piensa paso a paso" | Problemas complejos, matemáticas, lógica |
| Role Prompting | "Actúa como un experto en..." | Tareas especializadas |
| Temperature Control | Baja (0.2) para precisión, alta (0.8) para creatividad | Según el caso de uso |
| Max Tokens | Limitar longitud de respuesta | Para respuestas predecibles |
| Stop Sequences | "---" o "Pregunta:" | Para controlar el formato |

---

## 7. Rate Limiting, Error Handling y Retry

### Rate Limiting en el Servidor Proxy

```js
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minuto
  max: 30, // máximo 30 peticiones por minuto
  message: { error: 'Demasiadas peticiones. Intenta de nuevo en un minuto.' }
})

app.use('/api/chat', limiter)
```

### Error Handling en el Frontend

```js
async function sendMessage(messages, { onToken, signal }) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
      signal,
    })

    if (response.status === 429) {
      throw new Error('Rate limit excedido. Espera un momento.')
    }

    if (response.status === 401) {
      throw new Error('No autorizado. Inicia sesión nuevamente.')
    }

    if (!response.ok) {
      throw new Error(`Error del servidor (${response.status})`)
    }

    // Procesar stream...
  } catch (err) {
    if (err.name === 'AbortError') {
      console.log('Petición cancelada por el usuario')
      return
    }
    throw err
  }
}
```

### Retry Logic (Exponential Backoff)

```js
async function withRetry(fn, maxRetries = 3) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn()
    } catch (err) {
      if (attempt === maxRetries - 1) throw err
      if (err.status === 429 || err.status >= 500) {
        const delay = Math.min(1000 * Math.pow(2, attempt), 10000)
        await new Promise(r => setTimeout(r, delay))
      } else {
        throw err // Errores 4xx no se reintentan
      }
    }
  }
}

// Uso
const response = await withRetry(() => sendMessage(messages, { onToken }))
```

### Estados de Error en la UI

```jsx
function ChatInterface() {
  const [error, setError] = useState(null)

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={() => setError(null)}>Reintentar</button>
      </div>
    )
  }

  return <ChatMessages />
}
```

---

## 8. Seguridad - Nunca expongas API Keys

### Regla de Oro

**NUNCA** pongas API keys en el código del frontend. Cualquier clave en JavaScript del lado del cliente es visible para los usuarios.

### ❌ Prácticas Inseguras

```js
// ❌ API key hardcodeada
const OPENAI_KEY = 'sk-proj-abc123...'

// ❌ API key en .env del frontend (sigue siendo visible en el bundle)
const OPENAI_KEY = import.meta.env.VITE_OPENAI_API_KEY

// ❌ API key en headers desde el frontend
fetch('https://api.openai.com/v1/...', {
  headers: { Authorization: `Bearer ${OPENAI_KEY}` }
})
```

### ✅ Práctica Segura

```js
// ✅ Frontend: Solo llama a tu proxy
fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages })
})

// ✅ Servidor proxy: Aquí está la API key (segura)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY // SOLO en el servidor
})
```

### Checklist de Seguridad

- [ ] API keys solo en variables de entorno del servidor
- [ ] El frontend nunca tiene acceso a las keys
- [ ] Usa un proxy server para todas las llamadas a APIs externas
- [ ] Implementa rate limiting en el proxy
- [ ] Valida y sanitiza los inputs del usuario antes de enviarlos al LLM
- [ ] No permitas que el usuario modifique el system prompt arbitrariamente (o al menos hazlo con límites)
- [ ] Implementa logs de uso para detectar abusos
- [ ] Usa HTTPS en producción

---

## 9. Proyecto: AI Chat Assistant

### Características Implementadas

| Característica | Archivo | Descripción |
|---------------|---------|-------------|
| Chat en tiempo real | `ChatPage.jsx` | Interfaz de chat con streaming |
| Streaming de tokens | `aiClient.js` | Fetch + ReadableStream, tokens en vivo |
| Markdown en respuestas | `ChatMessage.jsx` | Renderizado con react-markdown |
| Document Q&A (RAG) | `RAGPage.jsx` | Mock RAG con 3 documentos |
| Prompt presets | `PresetsPage.jsx` | Biblioteca de system prompts |
| AI Playground | `PlaygroundPage.jsx` | Prueba de parámetros |
| Persistencia | `useChat.js` | Mensajes guardados en localStorage |
| Cancelar generación | `useChat.js` | AbortController |
| Proxy server | `server/proxy.js` | Express con SSE, mock de respuestas |

### Estructura del Proyecto

```
54-ai-integration/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
├── .gitignore
├── README.md
├── server/
│   └── proxy.js            # Express proxy server
├── src/
│   ├── main.jsx            # Entry point
│   ├── App.jsx             # Routes
│   ├── App.css             # Dark theme styles
│   ├── lib/
│   │   └── aiClient.js     # AI client con streaming
│   ├── hooks/
│   │   └── useChat.js      # Chat hook con estado
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ChatMessage.jsx
│   │   ├── ChatInput.jsx
│   │   └── SuggestionChips.jsx
│   └── pages/
│       ├── ChatPage.jsx
│       ├── RAGPage.jsx
│       ├── PresetsPage.jsx
│       └── PlaygroundPage.jsx
```

---

## 10. Ejercicios Prácticos

### Ejercicio 1: Conectar con OpenAI Real

Modifica `server/proxy.js` para usar la API real de OpenAI:

1. Instala `openai` con npm
2. Crea un archivo `.env` con `OPENAI_API_KEY=tu-key-aquí`
3. Reemplaza la función `generateResponse` mock con una llamada real a OpenAI
4. Prueba que el streaming funcione con respuestas reales

### Ejercicio 2: Agregar Soporte para Claude

Extiende el proxy para soportar el modelo `claude-3-sonnet`:

1. Agrega un nuevo endpoint `/api/chat-claude`
2. Implementa la llamada a la API de Anthropic
3. Adapta el formato de streaming (Claude usa eventos diferentes)
4. Agrega `claude-3-sonnet` como opción en el Playground

### Ejercicio 3: Implementar Rate Limiting

Agrega rate limiting real al servidor proxy:

1. Instala `express-rate-limit`
2. Configura un límite de 20 peticiones por minuto por IP
3. Muestra un mensaje amigable cuando se exceda el límite
4. Agrega un indicador visual en el frontend

### Ejercicio 4: RAG Real con Embeddings

Convierte el mock RAG en RAG real:

1. Usa la API de Embeddings de OpenAI para vectorizar los documentos
2. Almacena los embeddings en memoria o en un archivo JSON
3. Implementa búsqueda por similitud coseno
4. Inyecta los chunks más relevantes en el prompt

### Ejercicio 5: Mejoras UX

Agrega estas funcionalidades al chat:

1. **Regenerar respuesta**: Botón para pedir una nueva respuesta
2. **Editar mensaje**: Permitir editar el último mensaje enviado
3. **Exportar conversación**: Descargar el historial como JSON o Markdown
4. **Búsqueda en el historial**: Buscar mensajes anteriores por palabra clave
5. **Tema claro/oscuro**: Alternar entre temas

---

## 11. Cómo Ejecutar

### Requisitos

- Node.js 18+
- npm

### Instalación

```bash
# Clonar e instalar dependencias
cd 54-ai-integration
npm install
```

### Ejecutar (desarrollo)

```bash
# Terminal 1: Servidor proxy (mock AI)
npm run server

# Terminal 2: Frontend React
npm run dev
```

Abrir [http://localhost:5173](http://localhost:5173)

### Usar APIs Reales (opcional)

```bash
# Crear archivo .env
echo "OPENAI_API_KEY=tu-key" > .env
echo "ANTHROPIC_API_KEY=tu-key" >> .env
```

Luego modificar `server/proxy.js` para usar las APIs reales siguiendo los ejemplos de las secciones 2 y 3.

### Comandos

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia Vite en modo desarrollo |
| `npm run server` | Inicia el servidor proxy (puerto 3001) |
| `npm run build` | Compila para producción |
| `npm run preview` | Previsualiza la build |

---

## Recursos

- [OpenAI API Documentation](https://platform.openai.com/docs/api-reference)
- [Anthropic Claude API](https://docs.anthropic.com/claude/reference)
- [MDN: Streams API](https://developer.mozilla.org/en-US/docs/Web/API/Streams_API)
- [LangChain JS](https://js.langchain.com/docs)
- [Prompt Engineering Guide](https://www.promptingguide.ai/)
