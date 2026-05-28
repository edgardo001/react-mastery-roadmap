import { createContext, useState, useEffect, useCallback } from 'react';

export const AuthContext = createContext(null);

const MOCK_USERS = [
  { username: 'admin', password: 'admin123', name: 'Admin', email: 'admin@correo.com', role: 'admin' },
  { username: 'user', password: 'user123', name: 'Usuario Demo', email: 'user@correo.com', role: 'user' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('auth_user_13');
      if (stored) setUser(JSON.parse(stored));
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  const login = useCallback((username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const found = MOCK_USERS.find(u => u.username === username && u.password === password);
        if (found) {
          const { password: _, ...safeUser } = found;
          setUser(safeUser);
          localStorage.setItem('auth_user_13', JSON.stringify(safeUser));
          resolve(safeUser);
        } else {
          reject(new Error('Usuario o contraseña incorrectos'));
        }
      }, 800);
    });
  }, []);

  const register = useCallback((name, username, email, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = { username, name, email, role: 'user' };
        setUser(newUser);
        localStorage.setItem('auth_user_13', JSON.stringify(newUser));
        resolve(newUser);
      }, 800);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('auth_user_13');
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
