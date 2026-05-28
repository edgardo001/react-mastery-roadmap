import { useState } from 'react';
import { AuthProvider, useAuth, Navbar, ProtectedRoute } from './modules/auth';
import { UsersPage } from './modules/users';

function AppContent() {
  const [page, setPage] = useState('users');
  return (
    <>
      <Navbar currentPage={page} onNavigate={setPage} />
      <main>
        <ProtectedRoute>
          {page === 'users' && <UsersPage />}
        </ProtectedRoute>
      </main>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
