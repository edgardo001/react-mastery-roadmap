import { useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import PostsList from './components/PostsList';
import PostForm from './components/PostForm';
import InfinitePosts from './components/InfinitePosts';

function AppContent() {
  const [tab, setTab] = useState('standard');

  return (
    <div className="container">
      <h1>React Query</h1>
      <p className="subtitle">Paginación estándar, infinite scroll, mutations con optimistic updates</p>
      <div className="tabs">
        <button className={`tab-btn ${tab === 'standard' ? 'active' : ''}`} onClick={() => setTab('standard')}>
          Paginación Estándar
        </button>
        <button className={`tab-btn ${tab === 'infinite' ? 'active' : ''}`} onClick={() => setTab('infinite')}>
          Infinite Scroll
        </button>
      </div>
      <PostForm />
      {tab === 'standard' && <PostsList />}
      {tab === 'infinite' && <InfinitePosts />}
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
