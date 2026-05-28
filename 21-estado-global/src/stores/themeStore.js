import { create } from 'zustand';
import { persist, devtools } from 'zustand/middleware';

export const useThemeStore = create(
  devtools(
    persist(
      (set) => ({
        darkMode: false,
        toggle: () => set(state => ({ darkMode: !state.darkMode })),
        setDark: (value) => set({ darkMode: value }),
      }),
      { name: 'theme-store' }
    ),
    { name: 'ThemeStore' }
  )
);
