import { createContext, useState, useEffect, useCallback } from 'react';

export const AuthContext = createContext(null);

const MOCK_USERS = [
  { id: 1, username: 'admin', password: 'admin123', name: 'Admin', email: 'admin@correo.com', role: 'admin' },
  { id: 2, username: 'user', password: 'user123', name: 'Usuario Demo', email: 'user@correo.com', role: 'user' },
];

function generateToken(prefix) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({ sub: 1, name: 'User', iat: Date.now(), exp: Date.now() + 3600000 }));
  const signature = btoa(String(Math.random()));
  return `${prefix}_${header}.${payload}.${signature}`;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('jwt_user');
      const token = localStorage.getItem('access_token');
      if (stored && token) setUser(JSON.parse(stored));
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  const login = useCallback((username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const found = MOCK_USERS.find(u => u.username === username && u.password === password);
        if (found) {
          const { password: _, ...safeUser } = found;
          const access_token = generateToken('access');
          const refresh_token = generateToken('refresh');
          localStorage.setItem('access_token', access_token);
          localStorage.setItem('refresh_token', refresh_token);
          localStorage.setItem('jwt_user', JSON.stringify(safeUser));
          setUser(safeUser);
          resolve({ user: safeUser, access_token, refresh_token });
        } else {
          reject(new Error('Credenciales inválidas'));
        }
      }, 800);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('jwt_user');
  }, []);

  const checkAuth = useCallback(() => {
    const token = localStorage.getItem('access_token');
    const stored = localStorage.getItem('jwt_user');
    if (token && stored) {
      setUser(JSON.parse(stored));
      return true;
    }
    return false;
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}
