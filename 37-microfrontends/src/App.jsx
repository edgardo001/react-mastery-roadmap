import { useState } from 'react';
import { AppShell } from './host/AppShell';

function App() {
  const [page, setPage] = useState('dashboard');

  return <AppShell current={page} onNavigate={setPage} />;
}

export default App;
