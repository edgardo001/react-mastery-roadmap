import { useState, useEffect } from 'react';
import bffClient from '../lib/bffClient';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    setLoading(true);
    setError(null);
    bffClient
      .get('/users')
      .then(setUsers)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  const totalPages = Math.ceil(users.length / perPage);
  const paginated = users.slice((page - 1) * perPage, page * perPage);

  if (error) {
    return (
      <div className="page">
        <h1>Usuarios</h1>
        <div className="error-box">{error.message}</div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>Usuarios</h1>
      <p className="subtitle">Lista de usuarios obtenida a través del BFF (campos sensibles filtrados)</p>

      {loading ? (
        <div className="skeleton-grid">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="skeleton-card" />
          ))}
        </div>
      ) : (
        <>
          <div className="users-grid">
            {paginated.map((user) => (
              <div key={user.id} className="user-card">
                <div className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="user-info">
                  <h3>{user.name}</h3>
                  <p className="user-email">{user.email}</p>
                  <span className={`role-badge role-${user.role}`}>{user.role}</span>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                Anterior
              </button>
              <span className="page-info">
                Página {page} de {totalPages}
              </span>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
