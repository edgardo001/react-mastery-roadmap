import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

export const useAuthStore = create(
  devtools(
    persist(
      (set) => ({
        user: null,
        token: null,
        isAuthenticated: false,
        login: (email, password) => {
          const user = { id: 1, email, name: email.split('@')[0], role: 'admin' };
          set({ user, token: `token-${Date.now()}`, isAuthenticated: true });
        },
        logout: () => set({ user: null, token: null, isAuthenticated: false }),
      }),
      { name: 'arquitectura-auth' }
    ),
    { name: 'AuthStore' }
  )
);
