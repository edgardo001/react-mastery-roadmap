import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export const useUIStore = create(
  devtools(
    (set) => ({
      sidebarOpen: false,
      cartOpen: false,
      toasts: [],
      toggleSidebar: () => set(state => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleCart: () => set(state => ({ cartOpen: !state.cartOpen })),
      setCartOpen: (open) => set({ cartOpen: open }),
      addToast: (message, type = 'info') => {
        const id = Date.now();
        set(state => ({ toasts: [...state.toasts, { id, message, type }] }));
        setTimeout(() => {
          set(state => ({ toasts: state.toasts.filter(t => t.id !== id) }));
        }, 3000);
      },
      removeToast: (id) => set(state => ({ toasts: state.toasts.filter(t => t.id !== id) })),
    }),
    { name: 'UIStore' }
  )
);
