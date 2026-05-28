import { createContext, useState, useEffect, useCallback } from 'react';

export const AuthContext = createContext(null);

const MOCK_USERS = [
  { id: 1, username: 'admin', password: 'admin123', name: 'Admin', email: 'admin@correo.com', role: 'admin' },
  { id: 2, username: 'user', password: 'user123', name: 'Usuario Demo', email: 'user@correo.com', role: 'user' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(() => {
    return new Promise((resolve) => {
      setTimeout(() => {
        try {
          const stored = localStorage.getItem('cookie_user');
          if (stored) {
            const u = JSON.parse(stored);
            setUser(u);
            resolve(u);
          } else {
            resolve(null);
          }
        } catch {
          resolve(null);
        }
      }, 400);
    });
  }, []);

  useEffect(() => {
    checkAuth().finally(() => setLoading(false));
  }, [checkAuth]);

  const login = useCallback((username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const found = MOCK_USERS.find(u => u.username === username && u.password === password);
        if (found) {
          const { password: _, ...safeUser } = found;
          localStorage.setItem('cookie_user', JSON.stringify(safeUser));
          localStorage.setItem('cookie_session', `session_${Math.random().toString(36).slice(2)}`);
          setUser(safeUser);
          resolve(safeUser);
        } else {
          reject(new Error('Credenciales inválidas'));
        }
      }, 800);
    });
  }, []);

  const logout = useCallback(() => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setUser(null);
        localStorage.removeItem('cookie_user');
        localStorage.removeItem('cookie_session');
        resolve();
      }, 300);
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}
