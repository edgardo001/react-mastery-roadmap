import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

const DOCUMENTS = {
  'react-docs': {
    title: 'Documentación de React',
    content: `React es una biblioteca de JavaScript para construir interfaces de usuario.
Los componentes son la base de React. Un componente es una función que retorna JSX.
El estado (state) se maneja con el hook useState. Los efectos secundarios con useEffect.
React utiliza un Virtual DOM para optimizar las actualizaciones del DOM real.
Los hooks permiten usar estado y otras características sin escribir clases.
useContext permite compartir datos entre componentes sin prop drilling.
useReducer es alternativa a useState para lógica de estado compleja.`,
  },
  'js-guide': {
    title: 'Guía de JavaScript',
    content: `JavaScript es un lenguaje de programación de alto nivel e interpretado.
Los closures son funciones que recuerdan el ámbito en el que fueron creadas.
El event loop maneja la ejecución asíncrona con callbacks, promesas y async/await.
Las promesas representan un valor futuro. async/await es azúcar sintáctico sobre promesas.
El destructuring permite extraer valores de arrays y objetos de forma concisa.
Los módulos ES6 (import/export) permiten organizar código en archivos separados.`,
  },
  'css-ref': {
    title: 'Referencia CSS',
    content: `CSS (Cascading Style Sheets) describe cómo se renderizan los elementos HTML.
Flexbox es un modelo de layout unidimensional ideal para componentes UI.
Grid es un sistema de layout bidimensional para páginas completas.
Las variables CSS (custom properties) permiten reutilizar valores en la hoja de estilos.
Media queries permiten aplicar estilos condicionales según el dispositivo.
CSS Modules y CSS-in-JS son estrategias para estilos encapsulados en componentes.`,
  },
}

const RESPONSES = [
  '¡Excelente pregunta! Déjame explicarte este concepto en detalle.\n\n',
  'Para abordar esto, primero debemos entender los fundamentos.\n\n',
  'Aquí tienes una explicación completa:\n\n',
]

const TOPIC_RESPONSES = {
  react: '**React** es una biblioteca declarativa, eficiente y flexible para construir interfaces de usuario. Fue creada por Meta (Facebook) y se ha convertido en uno de los frameworks frontend más populares.\n\n### Principios clave:\n- **Componentes**: La UI se divide en componentes reutilizables e independientes\n- **Virtual DOM**: React mantiene una representación virtual del DOM y solo actualiza lo necesario\n- **Flujo de datos unidireccional**: Los datos fluen de padre a hijo mediante props\n- **Declarativo**: Describes *qué* quieres renderizar, no *cómo* hacerlo\n\n### Hooks principales:\n```jsx\n// useState - estado local\nconst [count, setCount] = useState(0)\n\n// useEffect - efectos secundarios\nuseEffect(() => {\n  document.title = `Contador: ${count}`\n}, [count])\n\n// useContext - contexto global\nconst theme = useContext(ThemeContext)\n```',
  hook: 'Los **hooks** son funciones que permiten a los componentes funcionales usar estado y otras características de React sin escribir clases.\n\n### useState:\n```jsx\nconst [estado, setEstado] = useState(valorInicial)\n```\nManeja el estado local del componente.\n\n### useEffect:\n```jsx\nuseEffect(() => {\n  // efecto\n  return () => { /* limpieza */ }\n}, [dependencias])\n```\nEjecuta efectos secundarios después del renderizado.\n\n### Custom Hooks:\nPuedes crear tus propios hooks para reutilizar lógica:\n```jsx\nfunction useWindowSize() {\n  const [size, setSize] = useState({ width: 0, height: 0 })\n  useEffect(() => {\n    const handler = () => setSize({ width: window.innerWidth, height: window.innerHeight })\n    window.addEventListener(\'resize\', handler)\n    return () => window.removeEventListener(\'resize\', handler)\n  }, [])\n  return size\n}\n```',
  stream: 'El **streaming con Server-Sent Events (SSE)** permite al servidor enviar datos al cliente en tiempo real a través de HTTP.\n\n### Cómo funciona:\n1. El servidor establece `Content-Type: text/event-stream`\n2. Los datos se envían en el formato `data: { mensaje }\\n\\n`\n3. El cliente usa `fetch` + `ReadableStream` para leer tokens incrementalmente\n\n### Implementación en el frontend:\n```js\nconst response = await fetch(\'/api/chat\', {\n  method: \'POST\',\n  headers: { \'Content-Type\': \'application/json\' },\n  body: JSON.stringify({ messages }),\n})\n\nconst reader = response.body.getReader()\nconst decoder = new TextDecoder()\n\nwhile (true) {\n  const { done, value } = await reader.read()\n  if (done) break\n  const text = decoder.decode(value)\n  // Procesar cada token y renderizarlo\n}\n```\n\n### Ventajas:\n- Menor latencia percibida\n- UX más natural (el usuario ve el texto generarse)\n- Permite cancelar la generación a medio camino',
  rag: '**RAG (Retrieval-Augmented Generation)** es un patrón arquitectónico que combina recuperación de información con generación de texto.\n\n### Flujo RAG:\n```\n1. Usuario hace una pregunta\n2. Se busca información relevante en una base de datos vectorial\n3. El contexto recuperado se inyecta en el prompt\n4. El LLM genera una respuesta basada en ese contexto\n```\n\n### Componentes clave:\n- **Embeddings**: Vectores numéricos que representan el significado semántico del texto\n- **Vector Database**: Almacena y busca vectores por similitud (coseno, dot product)\n- **Context Injection**: El prompt se construye con los fragmentos más relevantes\n\n### Ejemplo de prompt RAG:\n```\nContexto: {documentos_relevantes}\n\nPregunta: {pregunta_del_usuario}\n\nResponde basándote ÚNICAMENTE en el contexto proporcionado.\n```\n\n### Beneficios:\n- Reduce alucinaciones\n- Permite que el LLM responda sobre datos privados/actualizados\n- Mayor precisión en respuestas factuales',
  poema: 'Claro, aquí tienes un poema sobre programación:\n\n---\n\n**El Canto del Algoritmo**\n\n*En la noche silenciosa, la pantalla brilla,*\n*un canto de ceros y unos en la maravilla.*\n*Líneas que danzan en la oscuridad,*\n*tejiendo sueños con cada indentidad.*\n\n*El compilador susurra, el código despierta,*\n*una función cobra vida, la lógica es cierta.*\n*Entre llaves y paréntesis, el mundo se crea,*\n*un universo digital que todo lo llena.*\n\n*Bug tras bug, error tras error,*\n*el programador busca con fervor,*\n*esa línea perfecta, ese algoritmo exacto,*\n*que haga del caos un sistema abstracto.*\n\n*Y cuando al fin el programa compila,*\n*un suspiro de alivio el alma tranquiliza.*\n*Pues cada línea escrita con pasión y arte,*\n*es un sueño que late en cada parte.*\n\n---\n*— Un homenaje a quienes transforman ideas en código.*',
  depura: 'Vamos a depurar ese código paso a paso.\n\nEl código:\n```js\nconst x = null;\nconsole.log(x.length);\n```\n\n### Error:\n`TypeError: Cannot read properties of null (reading \'length\')`\n\n### Por qué ocurre:\n- `x` es `null`\n- `null` no es un objeto, no tiene propiedades\n- Intentar acceder a `.length` en `null` lanza un TypeError\n\n### Solución 1: Validación previa\n```js\nconst x = null;\nif (x !== null && x !== undefined) {\n  console.log(x.length);\n} else {\n  console.log(\'La variable es null o undefined\');\n}\n```\n\n### Solución 2: Optional chaining (ES2020)\n```js\nconst x = null;\nconsole.log(x?.length); // undefined (no lanza error)\n```\n\n### Solución 3: Nullish coalescing\n```js\nconst x = null;\nconsole.log(x?.length ?? 0); // 0\n```\n\n### Solución 4: Valor por defecto\n```js\nconst x = null ?? [];\nconsole.log(x.length); // 0\n```\n\n### Mejor práctica:\nSiempre validar que las variables existan antes de acceder a sus propiedades, especialmente cuando trabajas con datos de APIs o entradas de usuario.',
}

const RAG_RESPONSES = {
  'react-docs': [
    { keywords: ['componente', 'component', 'que es', 'qué es', 'definir'], response: 'Los **componentes** son la unidad fundamental de React. Un componente es una función que recibe props (propiedades) y retorna JSX (una sintaxis similar a HTML que describe la UI).\n\n### Ejemplo de componente:\n```jsx\nfunction Saludo({ nombre }) {\n  return <h1>Hola, {nombre}!</h1>\n}\n```\n\nLos componentes pueden ser:\n- **Funcionales**: funciones que retornan JSX\n- **De clase**: clases que extienden `React.Component` (menos comunes hoy)\n\nCada componente maneja su propio estado y ciclo de vida de forma independiente, permitiendo construir UIs complejas a partir de piezas pequeñas y reutilizables.' },
    { keywords: ['state', 'estado', 'usestate', 'use state'], response: 'El **estado (state)** en React se maneja principalmente con el hook `useState`. El estado permite que un componente recuerde información entre renderizados.\n\n```jsx\nimport { useState } from \'react\'\n\nfunction Contador() {\n  const [count, setCount] = useState(0)\n  \n  return (\n    <div>\n      <p>Has hecho clic {count} veces</p>\n      <button onClick={() => setCount(count + 1)}>+1</button>\n    </div>\n  )\n}\n```\n\n**Importante:** Cuando el estado cambia con `setCount`, React automáticamente re-renderiza el componente para reflejar los nuevos valores en la UI.' },
    { keywords: ['effect', 'efecto', 'useeffect', 'use effect'], response: 'Los **efectos secundarios** se manejan con el hook `useEffect`. Se ejecutan después de que el componente se renderiza.\n\n```jsx\nuseEffect(() => {\n  // Código del efecto\n  console.log(\'El componente se montó o actualizó\')\n  \n  // Función de limpieza (opcional)\n  return () => {\n    console.log(\'El componente se desmontó\')\n  }\n}, [dependencias]) // Solo se re-ejecuta si las dependencias cambian\n```\n\n**Usos comunes:**\n- Llamadas a APIs\n- Suscripciones\n- Manipulación del DOM\n- Timers (setInterval, setTimeout)' },
  ],
  'js-guide': [
    { keywords: ['closure', 'clausura', 'ámbito', 'ambito'], response: 'Un **closure** (clausura) es una función que recuerda el ámbito (scope) en el que fue creada, incluso después de que ese ámbito haya terminado.\n\n```js\nfunction crearContador() {\n  let contador = 0\n  return function() {\n    contador++\n    return contador\n  }\n}\n\nconst miContador = crearContador()\nconsole.log(miContador()) // 1\nconsole.log(miContador()) // 2\nconsole.log(miContador()) // 3\n```\n\n**¿Por qué es útil?**\n- Permite tener variables privadas\n- Es la base de patrones como memoización y currying\n- Se usa extensamente en React (cada hook usa closures internamente)' },
    { keywords: ['promesa', 'promise', 'asincrono', 'asíncrono', 'async', 'await'], response: 'JavaScript maneja la **asincronía** con tres mecanismos principales:\n\n### 1. Callbacks (el más antiguo)\n```js\nfs.readFile(\'archivo.txt\', (err, data) => {\n  if (err) console.error(err)\n  else console.log(data)\n})\n```\n\n### 2. Promesas\n```js\nfetch(\'/api/datos\')\n  .then(res => res.json())\n  .then(data => console.log(data))\n  .catch(err => console.error(err))\n```\n\n### 3. Async/Await (el más moderno)\n```js\nasync function obtenerDatos() {\n  try {\n    const res = await fetch(\'/api/datos\')\n    const data = await res.json()\n    return data\n  } catch (err) {\n    console.error(err)\n  }\n}\n```\n\nEl **Event Loop** es el mecanismo que coordina la ejecución síncrona y asíncrona en JavaScript.' },
  ],
  'css-ref': [
    { keywords: ['flexbox', 'flex'], response: '**Flexbox** es un modelo de layout unidimensional que distribuye espacio entre elementos en una fila o columna.\n\n```css\n.contenedor {\n  display: flex;\n  justify-content: center; /* eje principal */\n  align-items: center;     /* eje transversal */\n  gap: 16px;               /* espacio entre items */\n  flex-wrap: wrap;         /* salto de línea */\n}\n```\n\n**Propiedades del contenedor:**\n- `flex-direction`: row | column\n- `justify-content`: flex-start | center | space-between | space-around\n- `align-items`: stretch | center | flex-start | flex-end\n\n**Propiedades del item:**\n- `flex`: shorthand de flex-grow, flex-shrink, flex-basis\n- `align-self`: sobrescribe align-items para un item específico' },
    { keywords: ['grid'], response: '**CSS Grid** es un sistema de layout bidimensional que permite controlar filas y columnas simultáneamente.\n\n```css\n.contenedor {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  grid-template-rows: auto;\n  gap: 16px;\n}\n\n.header {\n  grid-column: 1 / -1; /* ocupa toda la fila */\n}\n```\n\n**Diferencias clave con Flexbox:**\n- Grid: bidimensional (filas Y columnas)\n- Flexbox: unidimensional (filas O columnas)\n- Grid es ideal para layouts de página completa\n- Flexbox es ideal para componentes UI y barras de navegación' },
  ],
}

function findRagResponse(documentId, question) {
  const q = question.toLowerCase()
  const docResponses = RAG_RESPONSES[documentId] || []
  
  for (const entry of docResponses) {
    if (entry.keywords.some(kw => q.includes(kw))) {
      return entry.response
    }
  }
  
  return `Basado en la documentación de **${DOCUMENTS[documentId]?.title || 'los documentos'}**, puedo decirte que:\n\nEl documento proporciona información detallada sobre este tema. Para una respuesta más precisa, te recomendaría revisar las secciones específicas del documento o reformular tu pregunta con más detalles sobre qué aspecto te interesa.`
}

function findRelevantContext(documentId, question) {
  const doc = DOCUMENTS[documentId]
  if (!doc) return ''
  
  const q = question.toLowerCase()
  const lines = doc.content.split('\n')
  const relevant = lines.filter(line => {
    const l = line.toLowerCase()
    return q.split(' ').some(word => word.length > 3 && l.includes(word))
  })
  
  return relevant.length > 0 ? relevant.join('\n') : lines.slice(0, 3).join('\n')
}

function generateResponse(messages, systemPrompt) {
  const lastMsg = messages[messages.length - 1]?.content?.toLowerCase() || ''
  
  for (const [topic, response] of Object.entries(TOPIC_RESPONSES)) {
    if (lastMsg.includes(topic)) {
      return response
    }
  }
  
  if (lastMsg.includes('hola') || lastMsg.includes('buenas') || lastMsg.includes('saludos')) {
    return '¡Hola! Soy tu asistente AI. Estoy aquí para ayudarte con cualquier pregunta que tengas. ¿En qué puedo ayudarte hoy?\n\nPuedes preguntarme sobre:\n- **React** y sus hooks\n- **JavaScript** (closures, promesas, async/await)\n- **CSS** (Flexbox, Grid)\n- **Streaming** con SSE\n- **RAG** (Retrieval-Augmented Generation)\n- O simplemente pedirme un poema o ayuda para depurar código.'
  }
  
  return `Gracias por tu mensaje. Según el contexto proporcionado${systemPrompt ? ' y las instrucciones del sistema' : ''}, aquí tienes una respuesta:\n\n"${messages[messages.length - 1]?.content || 'Mensaje recibido'}"\n\nEste es un **mock de respuesta** del servidor proxy. En producción, esta respuesta sería generada por un LLM real como GPT-4o o Claude.\n\n### ¿Qué está pasando aquí?\n1. El frontend envía tu mensaje al servidor proxy (`POST /api/chat`)\n2. El servidor proxy devuelve tokens uno por uno usando **SSE** (Server-Sent Events)\n3. El frontend lee el stream con `ReadableStream` y renderiza cada token\n\n### Características del streaming:\n- ✅ Los tokens aparecen en tiempo real\n- ✅ Puedes cancelar la generación\n- ✅ El mensaje se renderiza con Markdown\n- ✅ Se muestra el timestamp de cada mensaje`
}

app.post('/api/chat', async (req, res) => {
  const { messages, systemPrompt = '', model = 'gpt-4o', temperature = 0.7 } = req.body

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
  })

  const fullResponse = generateResponse(messages, systemPrompt)
  const words = fullResponse.split(/(?<=\s)/)
  let index = 0

  const interval = setInterval(() => {
    if (index < words.length) {
      const token = words[index]
      res.write(`data: ${JSON.stringify({ token })}\n\n`)
      index++
    } else {
      res.write(`data: ${JSON.stringify({ token: '\n' })}\n\n`)
      res.write('data: [DONE]\n\n')
      clearInterval(interval)
      res.end()
    }
  }, 50)

  req.on('close', () => {
    clearInterval(interval)
    res.end()
  })
})

app.post('/api/rag', async (req, res) => {
  const { documentId, question } = req.body

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
  })

  await new Promise(r => setTimeout(r, 100))

  const context = findRelevantContext(documentId, question)
  const response = findRagResponse(documentId, question)

  res.write(`data: ${JSON.stringify({ context })}\n\n`)

  const words = response.split(/(?<=\s)/)
  let index = 0

  const interval = setInterval(() => {
    if (index < words.length) {
      res.write(`data: ${JSON.stringify({ token: words[index] })}\n\n`)
      index++
    } else {
      res.write('data: [DONE]\n\n')
      clearInterval(interval)
      res.end()
    }
  }, 40)

  req.on('close', () => {
    clearInterval(interval)
    res.end()
  })
})

app.listen(PORT, () => {
  console.log(`AI Proxy server running on http://localhost:${PORT}`)
  console.log(`Endpoints:`)
  console.log(`  POST /api/chat  - Chat completions (streaming)`)
  console.log(`  POST /api/rag   - RAG document Q&A (streaming)`)
  console.log(`\nNOTE: This is a MOCK server. Replace with real OpenAI/Claude API calls in production.`)
  console.log(`Security: API keys must NEVER be exposed in the frontend. Always use a proxy.`)
})
