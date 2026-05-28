# 44 - GraphQL + Apollo Client

Módulo educativo sobre GraphQL con Apollo Client para aplicaciones React empresariales.

## GraphQL vs REST

### REST
- **Múltiples endpoints**: `/users`, `/users/1`, `/users/1/posts`
- **Over-fetching**: Recibes datos que no necesitas
- **Under-fetching**: Necesitas múltiples llamadas para obtener datos relacionados
- **Versionado**: `/v1/users`, `/v2/users`
- **Caché HTTP**: Aprovecha caché de navegador y CDNs

### GraphQL
- **Un solo endpoint**: `/graphql`
- **Solicitud precisa**: Pides exactamente los campos que necesitas
- **Relaciones eficientes**: Una consulta obtiene datos relacionados (users + posts)
- **Evolución sin versiones**: El schema se extiende sin romper clientes existentes
- **Tipado fuerte**: Schema definido con tipos, validación en tiempo de compilación

### Cuándo usar cada uno

| Escenario | REST | GraphQL |
|-----------|------|---------|
| API simple y estable | ✅ | ❌ |
| Aplicaciones móviles (payload mínimo) | ❌ | ✅ |
| Múltiples fuentes de datos | ❌ | ✅ |
| Caché HTTP/CDN extensiva | ✅ | ❌ |
| Subida de archivos | ✅ | ⚠️ |
| Equipos frontend/backend independientes | ⚠️ | ✅ |
| APIs públicas con ecosistema amplio | ✅ | ⚠️ |

## Apollo Client Setup

```jsx
import { ApolloClient, InMemoryCache, ApolloProvider, HttpLink, from } from '@apollo/client'
import { onError } from '@apollo/client/link/error'

const httpLink = new HttpLink({
  uri: 'https://graphqlzero.almansi.me/api',
})

const errorLink = onError(({ graphQLErrors, networkError }) => {
  if (graphQLErrors) console.error('GraphQL error:', graphQLErrors)
  if (networkError) console.error('Network error:', networkError)
})

const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        users: { keyArgs: false, merge(existing, incoming) { ... } }
      }
    }
  }
})

const client = new ApolloClient({
  link: from([errorLink, httpLink]),
  cache,
})

function App() {
  return (
    <ApolloProvider client={client}>
      <Router>
        <Routes>...</Routes>
      </Router>
    </ApolloProvider>
  )
}
```

## Queries

Las queries obtienen datos del servidor. Con Apollo Client se usa `useQuery`:

```jsx
import { useQuery, gql } from '@apollo/client'

const GET_POSTS = gql`
  query GetPosts {
    posts {
      data { id title body }
    }
  }
`

function PostsList() {
  const { loading, error, data, refetch } = useQuery(GET_POSTS)

  if (loading) return <p>Cargando...</p>
  if (error) return <p>Error: {error.message}</p>

  return data.posts.data.map(post => (
    <div key={post.id}>{post.title}</div>
  ))
}
```

### Variables en Queries

```jsx
useQuery(GET_USER, {
  variables: { id: '1' },
})
```

## Mutations

Las mutations modifican datos en el servidor:

```jsx
import { useMutation, gql } from '@apollo/client'

const CREATE_POST = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) { id title body }
  }
`

function CreatePostForm() {
  const [createPost, { loading, error, data }] = useMutation(CREATE_POST)

  const handleSubmit = () => {
    createPost({
      variables: { input: { title: 'Mi post', body: 'Contenido' } },
      refetchQueries: [{ query: GET_POSTS }],
      onCompleted: () => alert('Post creado'),
    })
  }
}
```

## Fragments

Los fragments permiten reutilizar selecciones de campos:

```graphql
fragment UserFields on User {
  id
  name
  username
  email
  company { name }
}
```

```jsx
const USER_FIELDS = gql`
  fragment UserFields on User {
    id name username email company { name }
  }
`

const GET_USERS = gql`
  query GetUsers {
    users { data { ...UserFields } }
  }
  ${USER_FIELDS}
`
```

## Paginación

### Offset-based pagination

```graphql
query GetUsers($options: PageQueryOptions) {
  users(options: $options) {
    data { id name }
    meta { totalCount }
  }
}
```

```jsx
const { data, fetchMore } = useQuery(GET_USERS, {
  variables: { options: { paginate: { page: 1, limit: 5 } } },
})

const loadMore = () => {
  fetchMore({
    variables: { options: { paginate: { page: page + 1, limit: 5 } } },
  })
}
```

### Type Policy para merge

```js
const cache = new InMemoryCache({
  typePolicies: {
    Query: {
      fields: {
        users: {
          keyArgs: false,
          merge(existing, incoming) {
            if (!existing) return incoming
            return {
              ...incoming,
              data: [...existing.data, ...incoming.data],
            }
          },
        },
      },
    },
  },
})
```

### Cursor-based pagination

```graphql
query GetUsers($first: Int, $after: String) {
  users(first: $first, after: $after) {
    edges { node { id name } cursor }
    pageInfo { hasNextPage endCursor }
  }
}
```

## Estrategias de Caché

### Type Policies

Definen cómo los tipos se almacenan en el caché normalizado:

```js
const cache = new InMemoryCache({
  typePolicies: {
    Todo: {
      keyFields: ['id'],
    },
    Query: {
      fields: {
        todos: {
          merge(existing, incoming) { ... },
          read(existing) { ... },
        },
      },
    },
  },
})
```

### Field Policies

Controlan el comportamiento de campos individuales:

```js
fields: {
  todos: {
    keyArgs: ['filter'],
    merge(existing, incoming) {
      if (!existing) return incoming
      return { ...incoming, data: [...existing.data, ...incoming.data] }
    },
  },
}
```

### cache.modify vs refetchQueries

**refetchQueries**: Vuelve a ejecutar queries después de una mutación. Sencillo pero hace llamadas extra.

**cache.modify**: Actualiza el caché directamente sin llamadas adicionales:

```js
const [createTask] = useMutation(CREATE_TASK, {
  update: (cache, { data }) => {
    const existing = cache.readQuery({ query: GET_TASKS })
    cache.writeQuery({
      query: GET_TASKS,
      data: {
        todos: {
          ...existing.todos,
          data: [data.createTodo, ...existing.todos.data],
        },
      },
    })
  },
})
```

## Subscriptions

Las subscriptions permiten recibir datos en tiempo real:

```jsx
import { useSubscription, gql } from '@apollo/client'

const POST_ADDED = gql`
  subscription OnPostAdded {
    postAdded { id title body }
  }
`

function LivePosts() {
  const { data, loading } = useSubscription(POST_ADDED)

  return <div>Nuevo post: {data?.postAdded.title}</div>
}
```

## Error Handling

### ApolloError

```js
const { error } = useQuery(GET_POSTS)

if (error) {
  console.log(error.graphQLErrors) // Errores del servidor GraphQL
  console.log(error.networkError)  // Errores de red
  console.log(error.message)       // Mensaje combinado
}
```

### onError Link

```js
const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
  if (graphQLErrors) {
    for (let err of graphQLErrors) {
      if (err.extensions?.code === 'UNAUTHENTICATED') {
        // Redirigir a login
      }
    }
  }
  if (networkError) {
    console.error('Error de red:', networkError.message)
  }
})
```

### Error Policies

```js
useQuery(GET_POSTS, {
  errorPolicy: 'all',    // Devuelve datos parciales + errores
  // errorPolicy: 'none', // Lanza error (default)
  // errorPolicy: 'ignore', // Ignora errores
})
```

## Actualizaciones Optimistas

Muestran el resultado inmediatamente antes de la respuesta del servidor:

```js
const [createTask] = useMutation(CREATE_TASK, {
  optimisticResponse: {
    createTodo: {
      __typename: 'Todo',
      id: `temp-${Date.now()}`,
      title: 'Nueva tarea',
      completed: false,
      user: { __typename: 'User', id: '1', name: 'Tú' },
    },
  },
  update: (cache, { data }) => {
    // Actualizar caché con el resultado real
  },
})
```

## Proyecto: Task Manager

El Task Manager implementa un CRUD completo usando GraphQL:

- **Listar tareas**: `useQuery(GET_TASKS)` con paginación
- **Crear tarea**: `useMutation(CREATE_TASK)` con actualización optimista y `cache.update`
- **Actualizar tarea**: `useMutation(UPDATE_TASK)` para marcar como completada
- **Eliminar tarea**: `useMutation(DELETE_TASK)` con `cache.modify` para eliminar del caché
- **Filtros**: Botones para filtrar por estado (todas, pendientes, completadas)

Demo: Navega a `/tasks` en la aplicación.

## Ejercicios Prácticos

### Ejercicio 1: Query con Filtros
Agrega un campo de búsqueda en UsersPage que filtre usuarios por nombre usando variables en la query.

### Ejercicio 2: Fragment para Post
Crea un fragmento `PostFields` con los campos id, title, body y user, y reutilízalo en GET_POSTS y GET_POST.

### Ejercicio 3: Paginación Cursor-based
Implementa la paginación de posts usando cursores en lugar de páginas numéricas.

### Ejercicio 4: Optimistic Update en Posts
Agrega actualizaciones optimistas a la mutación de crear post en PostsPage.

### Ejercicio 5: Error Boundary Global
Implementa un `ErrorBoundary` que capture errores de Apollo Client usando `onError` link y muestre un componente de error amigable.

## Cómo ejecutar

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build
npm run preview
```

La aplicación se conecta a la API pública GraphQL Zero: https://graphqlzero.almansi.me/api

> Este API es pública y permite queries estándar de usuarios, posts, comentarios y tareas.
