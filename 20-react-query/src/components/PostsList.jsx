import { useState } from 'react';
import { usePosts } from '../hooks/usePosts';

export default function PostsList() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, error, isFetching } = usePosts(page);

  if (isLoading) return <div className="section"><div className="status-badge loading">Cargando posts...</div></div>;
  if (isError) return <div className="section"><div className="status-badge error">Error: {error?.message}</div></div>;

  return (
    <div className="section">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>Posts (Paginación Estándar)</h2>
        {isFetching && <span className="status-badge loading">Actualizando...</span>}
      </div>
      {data.data.map(post => (
        <div key={post.id} className="post">
          <div className="post-header">
            <h3>{post.title}</h3>
            <span className="status-badge success">{post.likes} ❤️</span>
          </div>
          <p>{post.body}</p>
          <div className="post-meta">
            <span>👤 {post.author}</span>
            <span>📅 {post.createdAt}</span>
          </div>
        </div>
      ))}
      <div className="pagination-bar">
        <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Anterior</button>
        <span>Página {data.page} de {data.totalPages}</span>
        <button disabled={page >= data.totalPages} onClick={() => setPage(p => p + 1)}>Siguiente</button>
      </div>
    </div>
  );
}
