import { useState } from 'react'
import { useMutation } from '@apollo/client'
import { useNavigate } from 'react-router-dom'
import { CREATE_POST } from '../graphql/mutations'
import { GET_POSTS } from '../graphql/queries'

function CreatePostPage() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const [createPost, { loading, error }] = useMutation(CREATE_POST, {
    refetchQueries: [{ query: GET_POSTS, variables: { options: { paginate: { page: 1, limit: 10 } } } }],
    onCompleted: (data) => {
      alert(`Post creado con ID: ${data.createPost.id}`)
      navigate('/posts')
    },
    onError: (err) => {
      alert(`Error: ${err.message}`)
    },
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) {
      alert('Todos los campos son requeridos')
      return
    }
    createPost({
      variables: { input: { title, body } },
    })
  }

  return (
    <div className="page">
      <h1>Crear Nuevo Post</h1>
      <form className="card form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Título</label>
          <input
            id="title"
            placeholder="Ingresa el título"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="body">Contenido</label>
          <textarea
            id="body"
            placeholder="Ingresa el contenido del post"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            rows={6}
          />
        </div>
        {error && (
          <div className="error">
            Error de validación: {error.graphQLErrors?.[0]?.message || error.message}
          </div>
        )}
        <button className="btn" type="submit" disabled={loading}>
          {loading ? 'Publicando...' : 'Publicar Post'}
        </button>
      </form>
    </div>
  )
}

export default CreatePostPage
