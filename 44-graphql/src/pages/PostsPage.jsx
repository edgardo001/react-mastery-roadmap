import { useState } from 'react'
import { useQuery, useMutation } from '@apollo/client'
import { GET_POSTS } from '../graphql/queries'
import { CREATE_POST, DELETE_POST } from '../graphql/mutations'

function PostsPage() {
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const { loading, error, data, refetch } = useQuery(GET_POSTS, {
    variables: {
      options: { paginate: { page: 1, limit: 10 } },
    },
  })

  const [createPost, { loading: creating }] = useMutation(CREATE_POST, {
    refetchQueries: [{ query: GET_POSTS, variables: { options: { paginate: { page: 1, limit: 10 } } } }],
    onCompleted: () => {
      setTitle('')
      setBody('')
      setShowForm(false)
    },
  })

  const [deletePost] = useMutation(DELETE_POST, {
    refetchQueries: [{ query: GET_POSTS, variables: { options: { paginate: { page: 1, limit: 10 } } } }],
  })

  const handleCreate = (e) => {
    e.preventDefault()
    createPost({
      variables: { input: { title, body } },
      optimisticResponse: {
        createPost: {
          __typename: 'Post',
          id: `temp-${Date.now()}`,
          title,
          body,
          user: { __typename: 'User', id: '1', name: 'Tú' },
        },
      },
    })
  }

  const handleDelete = (id) => {
    deletePost({ variables: { id } })
  }

  if (loading) return <div className="loading">Cargando posts...</div>
  if (error) return <div className="error">Error: {error.message}</div>

  const posts = data?.posts?.data || []

  return (
    <div className="page">
      <div className="page-header">
        <h1>Posts</h1>
        <div>
          <button className="btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancelar' : 'Nuevo Post'}
          </button>
          <button className="btn btn-secondary" onClick={() => refetch()} style={{ marginLeft: 8 }}>
            Refrescar
          </button>
        </div>
      </div>

      {showForm && (
        <form className="card form" onSubmit={handleCreate}>
          <h3>Crear Post</h3>
          <input
            placeholder="Título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Contenido"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows={4}
          />
          <button className="btn" type="submit" disabled={creating}>
            {creating ? 'Creando...' : 'Crear Post'}
          </button>
        </form>
      )}

      <div className="list">
        {posts.map((post) => (
          <div key={post.id} className="card">
            <div className="card-header">
              <h3>{post.title}</h3>
              <button className="btn-danger" onClick={() => handleDelete(post.id)}>
                Eliminar
              </button>
            </div>
            <p>{post.body}</p>
            {post.user && <p className="text-muted">Por: {post.user.name}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default PostsPage
