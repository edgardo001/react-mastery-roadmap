import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../stores/authStore';

export function useAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const login = useAuthStore(s => s.login);
  const logout = useAuthStore(s => s.logout);
  const navigate = useNavigate();

  function handleLogin(email, password) {
    setIsLoading(true);
    setTimeout(() => {
      login(email, password);
      setIsLoading(false);
      navigate('/');
    }, 500);
  }

  function handleLogout() {
    logout();
    navigate('/auth');
  }

  return { login: handleLogin, logout: handleLogout, isLoading };
}
