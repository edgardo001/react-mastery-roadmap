import { useRef, useEffect, useCallback } from 'react';
import { useInfinitePosts } from '../hooks/usePosts';

export default function InfinitePosts() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error } = useInfinitePosts();
  const observerRef = useRef(null);
  const loadMoreRef = useCallback(node => {
    if (isFetchingNextPage) return;
    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasNextPage) fetchNextPage();
    });
    if (node) observerRef.current.observe(node);
  }, [isFetchingNextPage, hasNextPage, fetchNextPage]);

  if (isLoading) return <div className="section"><div className="status-badge loading">Cargando posts infinitos...</div></div>;
  if (isError) return <div className="section"><div className="status-badge error">Error: {error?.message}</div></div>;

  const posts = data.pages.flatMap(page => page.data);

  return (
    <div className="section">
      <h2>Posts (Infinite Scroll)</h2>
      {posts.map(post => (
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
      {isFetchingNextPage && <div className="infinite-loader"><span className="status-badge loading">Cargando más posts...</span></div>}
      {hasNextPage && <div ref={loadMoreRef} className="infinite-trigger">Desplázate para cargar más</div>}
      {!hasNextPage && <div className="infinite-trigger" style={{ color: '#22c55e' }}>✓ Todos los posts cargados</div>}
    </div>
  );
}
