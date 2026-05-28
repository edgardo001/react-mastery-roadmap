import { useState } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import UsersList from './components/UsersList';
import UserForm from './components/UserForm';
import PostsList from './components/PostsList';

function UsersPage() {
  const [editUser, setEditUser] = useState(null);

  return (
    <div className="grid-2">
      <div className="section-card">
        <UserForm editUser={editUser} onClearEdit={() => setEditUser(null)} />
      </div>
      <div className="section-card">
        <UsersList onEdit={setEditUser} />
      </div>
    </div>
  );
}

function PostsPage() {
  return (
    <div>
      <PostsList />
    </div>
  );
}

function NavTabs() {
  const location = useLocation();
  return (
    <nav className="nav-tabs">
      <NavLink to="/" end>
        <span className={`btn btn-sm ${location.pathname === '/' ? '' : 'btn-outline'}`}>Usuarios (CRUD)</span>
      </NavLink>
      <NavLink to="/posts">
        <span className={`btn btn-sm ${location.pathname === '/posts' ? '' : 'btn-outline'}`}>Posts (Paginación)</span>
      </NavLink>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <h1>🌐 Consumo de APIs</h1>
        <p className="subtitle">TanStack Query + Axios + JSONPlaceholder</p>

        <NavTabs />

        <Routes>
          <Route path="/" element={<UsersPage />} />
          <Route path="/posts" element={<PostsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
