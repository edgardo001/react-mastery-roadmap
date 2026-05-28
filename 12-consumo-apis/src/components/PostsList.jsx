import { useState } from 'react';
import { usePosts, useDeletePost, useCreatePost } from '../hooks/usePosts';

export default function PostsList() {
  const [page, setPage] = useState(1);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const limit = 8;

  const { data, isLoading, error } = usePosts(page, limit);
  const createMutation = useCreatePost();
  const deleteMutation = useDeletePost();
  const [deletingId, setDeletingId] = useState(null);

  const totalPages = data ? Math.ceil(data.total / limit) : 1;

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    await createMutation.mutateAsync({ title: newTitle, body: newBody, userId: 1 });
    setNewTitle('');
    setNewBody('');
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    await deleteMutation.mutateAsync(id);
    setDeletingId(null);
  };

  return (
    <div>
      <div className="section-card" style={{ marginBottom: '1rem' }}>
        <h2>Crear Post</h2>
        <form onSubmit={handleCreate}>
          <div className="row">
            <input placeholder="Título" value={newTitle} onChange={e => setNewTitle(e.target.value)} required />
          </div>
          <div className="row">
            <textarea placeholder="Contenido" value={newBody} onChange={e => setNewBody(e.target.value)} required />
          </div>
          <div className="row">
            <button type="submit" className="btn btn-sm btn-success" disabled={createMutation.isPending}>
              {createMutation.isPending ? 'Creando...' : 'Crear Post'}
            </button>
            <span className="badge badge-warning">POST /posts</span>
          </div>
        </form>
        {createMutation.isSuccess && <p className="text-success">✓ Post creado (simulado)</p>}
      </div>

      <div className="section-card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h2>Posts (Pág {page})</h2>
          <span className="badge badge-info">GET /posts?_page={page}&_limit={limit}</span>
        </div>

        {isLoading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p style={{ marginTop: '1rem' }}>Cargando posts...</p>
          </div>
        )}

        {error && <div className="error-state">Error: {error.message}</div>}

        {data && data.data.length === 0 && (
          <div className="empty-state"><p>No hay posts</p></div>
        )}

        {data && data.data.length > 0 && (
          <>
            {data.data.map(post => (
              <div key={post.id} style={{
                background: 'var(--bg)',
                borderRadius: 6,
                padding: '0.8rem',
                marginBottom: '0.5rem',
              }}>
                <div className="row" style={{ justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                  <strong>{post.title}</strong>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(post.id)}
                    disabled={deletingId === post.id}
                  >
                    {deletingId === post.id ? '...' : '✕'}
                  </button>
                </div>
                <p className="text-muted" style={{ fontSize: '0.85rem' }}>{post.body}</p>
              </div>
            ))}

            <div className="row" style={{ justifyContent: 'center', marginTop: '1rem' }}>
              <button className="btn btn-sm btn-outline" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
                ← Anterior
              </button>
              <span className="badge">Pág {page} de {totalPages}</span>
              <button className="btn btn-sm btn-outline" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
                Siguiente →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
