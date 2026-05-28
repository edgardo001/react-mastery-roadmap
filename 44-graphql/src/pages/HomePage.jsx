import { Link } from 'react-router-dom'

const codeExamples = {
  query: `import { useQuery, gql } from '@apollo/client'

const GET_POSTS = gql\`
  query GetPosts {
    posts {
      data { id title body }
    }
  }
\`

function PostsList() {
  const { loading, error, data } = useQuery(GET_POSTS)
  if (loading) return <p>Cargando...</p>
  if (error) return <p>Error: {error.message}</p>
  return data.posts.data.map(post => (
    <div key={post.id}>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
    </div>
  ))
}`,
  mutation: `import { useMutation, gql } from '@apollo/client'

const CREATE_POST = gql\`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) { id title }
  }
\`

function CreatePost() {
  const [createPost, { data, loading, error }] = useMutation(CREATE_POST)

  const handleSubmit = (e) => {
    e.preventDefault()
    createPost({
      variables: {
        input: { title: 'Nuevo', body: 'Contenido' }
      }
    })
  }

  if (loading) return <p>Enviando...</p>
  if (error) return <p>Error: {error.message}</p>
  return <form onSubmit={handleSubmit}>...</form>
}`,
  pagination: `const GET_USERS = gql\`
  query GetUsers($options: PageQueryOptions) {
    users(options: $options) { data { id name } meta { totalCount } }
  }
\`

function UsersPage() {
  const { loading, data, fetchMore } = useQuery(GET_USERS, {
    variables: { options: { paginate: { page: 1, limit: 5 } } }
  })

  const loadMore = () => {
    fetchMore({
      variables: {
        options: { paginate: { page: data.users.meta.page + 1, limit: 5 } }
      }
    })
  }

  return (
    <div>
      {data?.users.data.map(u => <p key={u.id}>{u.name}</p>)}
      <button onClick={loadMore}>Cargar más</button>
    </div>
  )
}`,
  optimistic: `const [updateTask] = useMutation(UPDATE_TASK, {
  update(cache, { data }) {
    cache.modify({
      fields: {
        todos(existing = {}) {
          return existing
        }
      }
    })
  },
  optimisticResponse: {
    updateTodo: {
      __typename: 'Todo',
      id: taskId,
      title: newTitle,
      completed: true,
    }
  }
})`,
}

function HomePage() {
  return (
    <div className="home">
      <header className="hero">
        <h1>GraphQL + Apollo Client</h1>
        <p className="subtitle">
          Aprende a consumir APIs GraphQL en React con Apollo Client
        </p>
        <div className="hero-links">
          <Link to="/users" className="btn">Usuarios</Link>
          <Link to="/posts" className="btn">Posts</Link>
          <Link to="/tasks" className="btn">Tareas</Link>
        </div>
      </header>

      <section className="section">
        <h2>GraphQL vs REST</h2>
        <div className="comparison">
          <div className="card">
            <h3>REST</h3>
            <ul>
              <li>Múltiples endpoints (/users, /users/1/posts)</li>
              <li>Over-fetching: recibe datos que no necesitas</li>
              <li>Under-fetching: necesitas varias llamadas</li>
              <li>Versiones de API (/v1/users)</li>
              <li>Ideal para APIs simples y caché HTTP</li>
            </ul>
          </div>
          <div className="card">
            <h3>GraphQL</h3>
            <ul>
              <li>Un solo endpoint /graphql</li>
              <li>Solicitas exactamente los campos que necesitas</li>
              <li>Una sola consulta obtiene datos relacionados</li>
              <li>Sin versiones, evolución mediante schema</li>
              <li>Ideal para aplicaciones complejas y móviles</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Cuándo usar GraphQL</h2>
        <div className="card">
          <p><strong>Usa GraphQL cuando:</strong></p>
          <ul>
            <li>Tienes múltiples fuentes de datos que combinar</li>
            <li>Necesitas reducir el payload en redes lentas (móvil)</li>
            <li>Tienes relaciones de datos complejas</li>
            <li>Equipos frontend y trabajan en paralelo</li>
            <li>Necesitas evolucionar la API sin versionar</li>
          </ul>
          <p><strong>Usa REST cuando:</strong></p>
          <ul>
            <li>Tienes una API simple y estable</li>
            <li>Necesitas caché HTTP extensiva (CDN)</li>
            <li>Subida de archivos es el caso de uso principal</li>
            <li>Tu equipo está más familiarizado con REST</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Queries: Consultar Datos</h2>
        <p>Con <code>useQuery</code> obtienes datos de forma declarativa. Apollo maneja el loading, error y caché automáticamente.</p>
        <pre><code>{codeExamples.query}</code></pre>
      </section>

      <section className="section">
        <h2>Mutations: Modificar Datos</h2>
        <p>Con <code>useMutation</code> ejecutas operaciones de escritura. Recibes una función para disparar la mutación y estados de loading/error.</p>
        <pre><code>{codeExamples.mutation}</code></pre>
      </section>

      <section className="section">
        <h2>Paginación con fetchMore</h2>
        <p>Apollo Client soporta paginación offset y cursor-based usando <code>fetchMore</code>. Combina resultados nuevos con existentes mediante políticas de merge en typePolicies.</p>
        <pre><code>{codeExamples.pagination}</code></pre>
      </section>

      <section className="section">
        <h2>Actualizaciones Optimistas</h2>
        <p>Las actualizaciones optimistas muestran el resultado inmediatamente en la UI antes de que el servidor responda, dando una experiencia de usuario instantánea.</p>
        <pre><code>{codeExamples.optimistic}</code></pre>
      </section>

      <section className="section">
        <h2>Estrategias de Caché</h2>
        <div className="card">
          <ul>
            <li><strong>Normalized Cache:</strong> Apollo normaliza los datos por tipo e ID, permitiendo actualizaciones consistentes.</li>
            <li><strong>Type Policies:</strong> Definen cómo los tipos se almacenan y recuperan del caché.</li>
            <li><strong>Field Policies:</strong> Controlan el comportamiento de campos individuales (merge, read, keyArgs).</li>
            <li><strong>refetchQueries:</strong> Vuelve a ejecutar queries después de una mutación.</li>
            <li><strong>cache.modify:</strong> Actualiza el caché directamente sin refetch.</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Manejo de Errores</h2>
        <p>Apollo Client proporciona múltiples capas de manejo de errores:</p>
        <div className="card">
          <ul>
            <li><strong>ApolloError:</strong> Combina graphQLErrors y networkError en un solo objeto.</li>
            <li><strong>onError link:</strong> Link de Apollo para interceptar y manejar errores globalmente.</li>
            <li><strong>Error policy:</strong> 'none' (default, lanza error), 'ignore' (omite errores), 'all' (devuelve datos parciales).</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h2>Proyecto: Task Manager</h2>
        <p>El proyecto <Link to="/tasks">Task Manager</Link> implementa un CRUD completo con GraphQL usando queries, mutaciones, actualizaciones optimistas y caché.</p>
      </section>
    </div>
  )
}

export default HomePage
