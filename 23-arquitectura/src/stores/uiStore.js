import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export const useUIStore = create(
  devtools(
    (set) => ({
      sidebarOpen: true,
      modalOpen: false,
      modalContent: null,
      toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),
      openModal: (content) => set({ modalOpen: true, modalContent: content }),
      closeModal: () => set({ modalOpen: false, modalContent: null }),
    }),
    { name: 'UIStore' }
  )
);
