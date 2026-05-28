import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

const products = [
  { id: 1, name: 'Laptop Pro', price: 1200 },
  { id: 2, name: 'Monitor 27"', price: 450 },
  { id: 3, name: 'Teclado Mecánico', price: 120 },
  { id: 4, name: 'Mouse Inalámbrico', price: 80 },
  { id: 5, name: 'Webcam HD', price: 150 },
  { id: 6, name: 'Audífonos', price: 200 },
];

export const useCartStore = create(
  devtools(
    (set, get) => ({
      items: [],
      products,
      addItem: (productId) => set(state => {
        const existing = state.items.find(i => i.id === productId);
        if (existing) {
          return { items: state.items.map(i => i.id === productId ? { ...i, quantity: i.quantity + 1 } : i) };
        }
        const product = products.find(p => p.id === productId);
        return { items: [...state.items, { ...product, quantity: 1 }] };
      }),
      removeItem: (productId) => set(state => ({
        items: state.items.filter(i => i.id !== productId),
      })),
      updateQuantity: (productId, quantity) => set(state => ({
        items: quantity <= 0
          ? state.items.filter(i => i.id !== productId)
          : state.items.map(i => i.id === productId ? { ...i, quantity } : i),
      })),
      clearCart: () => set({ items: [] }),
      getTotal: () => {
        const items = get().items;
        return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      },
      getItemCount: () => {
        const items = get().items;
        return items.reduce((sum, i) => sum + i.quantity, 0);
      },
    }),
    { name: 'CartStore' }
  )
);

useCartStore.subscribe((state) => {
  const total = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = state.items.reduce((sum, i) => sum + i.quantity, 0);
  console.log(`[CartStore] Items: ${count}, Total: $${total}`);
});
