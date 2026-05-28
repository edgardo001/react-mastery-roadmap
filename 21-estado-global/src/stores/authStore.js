import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

export const useAuthStore = create(
  devtools(
    persist(
      (set) => ({
        user: null,
        token: null,
        isAuthenticated: false,
        login: (email, password) => set({
          user: { email, name: email.split('@')[0] },
          token: `mock-token-${Date.now()}`,
          isAuthenticated: true,
        }),
        logout: () => set({ user: null, token: null, isAuthenticated: false }),
        updateProfile: (data) => set(state => ({
          user: state.user ? { ...state.user, ...data } : null,
        })),
      }),
      { name: 'auth-store' }
    ),
    { name: 'AuthStore' }
  )
);
