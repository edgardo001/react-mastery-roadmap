import { useState } from 'react'
import { useQuery } from '@apollo/client'
import { GET_USERS } from '../graphql/queries'

function UsersPage() {
  const [page, setPage] = useState(1)
  const limit = 5

  const { loading, error, data, fetchMore } = useQuery(GET_USERS, {
    variables: {
      options: { paginate: { page, limit } },
    },
  })

  const loadMore = () => {
    const nextPage = page + 1
    fetchMore({
      variables: {
        options: { paginate: { page: nextPage, limit } },
      },
      updateQuery: (prev, { fetchMoreResult }) => {
        if (!fetchMoreResult) return prev
        return {
          users: {
            ...fetchMoreResult.users,
            data: [...prev.users.data, ...fetchMoreResult.users.data],
          },
        }
      },
    })
    setPage(nextPage)
  }

  if (loading && !data) return <div className="loading">Cargando usuarios...</div>
  if (error) return <div className="error">Error: {error.message}</div>

  const users = data?.users?.data || []
  const total = data?.users?.meta?.totalCount || 0

  return (
    <div className="page">
      <h1>Usuarios</h1>
      <p className="meta">Total: {total} usuarios | Mostrando: {users.length}</p>
      <div className="list">
        {users.map((user) => (
          <div key={user.id} className="card">
            <h3>{user.name}</h3>
            <p className="text-muted">@{user.username}</p>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <p>{user.website}</p>
            {user.company && <p className="text-muted">{user.company.name}</p>}
          </div>
        ))}
      </div>
      {users.length < total && (
        <button className="btn" onClick={loadMore} disabled={loading}>
          {loading ? 'Cargando...' : 'Cargar más'}
        </button>
      )}
    </div>
  )
}

export default UsersPage
