import { createContext, useState, useContext, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'auth_user';

const MOCK_USERS = {
  admin: { name: 'Admin', role: 'admin', email: 'admin@example.com' },
  user: { name: 'Usuario Demo', role: 'user', email: 'user@example.com' },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  const login = useCallback((username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const found = MOCK_USERS[username];
        if (found && password === '1234') {
          const userData = { ...found, username };
          setUser(userData);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
          resolve(userData);
        } else {
          reject(new Error('Credenciales inválidas'));
        }
      }, 500);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
