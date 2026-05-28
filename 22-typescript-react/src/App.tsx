import { useState } from 'react';
import Button from './components/Button';
import List from './components/List';
import UserCard from './components/UserCard';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { User } from './types/user';

const mockUsers: User[] = [
  { id: 1, name: 'Ana García', email: 'ana@example.com', role: 'admin', createdAt: '2024-01-15' },
  { id: 2, name: 'Luis Martínez', email: 'luis@example.com', role: 'user', createdAt: '2024-02-20' },
  { id: 3, name: 'Sofía López', email: 'sofia@example.com', role: 'editor', createdAt: '2024-03-10' },
  { id: 4, name: 'Carlos Pérez', email: 'carlos@example.com', role: 'user', createdAt: '2024-04-05' },
  { id: 5, name: 'Elena Sánchez', email: 'elena@example.com', role: 'admin', createdAt: '2024-05-12' },
];

const sampleStrings = ['TypeScript', 'React', 'Vite', 'Hooks', 'Componentes'];

export default function App() {
  const [count, setCount] = useLocalStorage('demo-count', 0);
  const [variant, setVariant] = useState<'primary' | 'secondary' | 'danger'>('primary');

  return (
    <div className="container">
      <h1>React + TypeScript</h1>
      <p className="subtitle">Componentes tipados, hooks genéricos, interfaces y tipos</p>

      <div className="section">
        <h2>Button — Props tipadas con variant y size</h2>
        <div className="demo-row">
          <Button variant="primary" size="sm" onClick={() => setCount(c => c + 1)}>Small +</Button>
          <Button variant={variant} onClick={() => setCount(c => c + 1)}>Count: {count}</Button>
          <Button variant="secondary" onClick={() => setCount(c => c - 1)}>-1</Button>
          <Button variant="danger" size="lg" onClick={() => setCount(0)}>Reset</Button>
        </div>
        <div className="demo-row">
          <Button variant="primary" onClick={() => setVariant('primary')}>Primary</Button>
          <Button variant="secondary" onClick={() => setVariant('secondary')}>Secondary</Button>
          <Button variant="danger" onClick={() => setVariant('danger')}>Danger</Button>
        </div>
        <pre>useLocalStorage&lt;number&gt;('demo-count', 0) → {count}</pre>
      </div>

      <div className="section">
        <h2>List — Componente genérico &lt;T&gt;</h2>
        <List items={sampleStrings} keyExtractor={s => s} renderItem={s => <><strong>{s}</strong><span>✓</span></>} />
      </div>

      <div className="section">
        <h2>UserCard — Interfaz User tipada</h2>
        <div className="grid-3">
          {mockUsers.map(user => <UserCard key={user.id} user={user} />)}
        </div>
      </div>

      <div className="section">
        <h2>useFetch — Hook genérico</h2>
        <p>Tipado: <code>useFetch&lt;ApiResponse&lt;User&gt;&gt;(url)</code> — abre la consola para ver el tipado</p>
      </div>
    </div>
  );
}
