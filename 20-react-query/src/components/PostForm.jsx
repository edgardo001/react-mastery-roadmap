import { useState } from 'react';
import { useCreatePost } from '../hooks/useCreatePost';

export default function PostForm() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [author, setAuthor] = useState('');
  const mutation = useCreatePost();

  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !body || !author) return;
    mutation.mutate({ title, body, author });
    setTitle('');
    setBody('');
    setAuthor('');
  }

  return (
    <div className="section">
      <h2>Crear Post (Optimistic Update)</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <input placeholder="Título" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="form-row">
          <textarea placeholder="Contenido" value={body} onChange={e => setBody(e.target.value)} />
        </div>
        <div className="form-row">
          <input placeholder="Autor" value={author} onChange={e => setAuthor(e.target.value)} />
          <button type="submit" className="btn btn-primary" disabled={mutation.isPending || !title || !body || !author}>
            {mutation.isPending ? 'Creando...' : 'Crear Post'}
          </button>
        </div>
      </form>
      {mutation.isSuccess && <div className="status-badge success">✅ Post creado con optimistic update</div>}
    </div>
  );
}
